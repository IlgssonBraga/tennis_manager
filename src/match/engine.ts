import { A, type Player, type Surf, SURFS } from '../core/types';
import { clamp, lerp, Rng } from '../core/rng';
import { level } from '../core/population';
import { type Side } from '../core/rules';
import { type Ball, bounce, COURT, netH, PHYS, solve, stepBall, type SurfPhys } from './physics';

export type Shot = 'top' | 'flat' | 'slice' | 'lob' | 'drop';
export interface Input { mx: number; my: number; shot: Shot | null; held: boolean }
export type Diff = 'ini' | 'pro' | 'elite';
export const DIFFS: Record<Diff, { name: string; time: number; ai: number; help: number; react: number }> = {
  ini: { name: 'Iniciante', time: 0.72, ai: 1.4, help: 0.18, react: 0.12 },
  pro: { name: 'Profissional', time: 0.82, ai: 1.18, help: 0.12, react: 0.06 },
  elite: { name: 'Elite', time: 1, ai: 1, help: 0, react: 0 },
};
/** v: rapidez mínima e máxima (m/s) · spin · folga na rede · profundidade padrão · risco */
const SHOTS: Record<Shot, { v0: number; v1: number; spin: number; clear: number; depth: number; risk: number }> = {
  top: { v0: 20, v1: 36, spin: 0.8, clear: 0.55, depth: 9.3, risk: 0.92 },
  flat: { v0: 23, v1: 43, spin: 0.2, clear: 0.25, depth: 9.2, risk: 1.2 },
  slice: { v0: 15, v1: 25, spin: -0.75, clear: 0.25, depth: 9.2, risk: 0.85 },
  lob: { v0: 12.5, v1: 14.5, spin: 0.25, clear: 2.4, depth: 9.9, risk: 1 },
  drop: { v0: 10.5, v1: 12.5, spin: -0.7, clear: 0.22, depth: 2.7, risk: 1.1 },
};

export interface Swing { t: number; dur: number; kind: 'fh' | 'bh' | 'serve' | 'vol' | 'smash'; z: number; side: number }
export interface Actor {
  p: Player; a: number[]; f: 1 | -1; human: boolean; x: number; y: number; vx: number; vy: number;
  prep: number; armed: Shot | null; aimX: number; aimY: number; swing: Swing | null; run: number; fat: number;
  target: { x: number; y: number; t: number } | null; react: number; atNet: boolean; side: number; settled: number; g: { x: number; y: number; t: number; z: number; out?: boolean } | null; gT: number; gAt: number;
}
export type Ev = { k: 'hit'; v: number; who: Side; shot: Shot | 'serve'; q: number } | { k: 'bounce'; x: number; y: number; in: boolean } | { k: 'net' } | { k: 'fault'; double: boolean } | { k: 'point'; w: Side; why: Why } | { k: 'miss' };
export type Why = 'ace' | 'winner' | 'erro' | 'forçado' | 'dupla';
export interface Stats { aces: number; df: number; win: number; ue: number; first: number; firstIn: number; top: number }
const zero = (): Stats => ({ aces: 0, df: 0, win: 0, ue: 0, first: 0, firstIn: 0, top: 0 });

/** comprime a diferença entre os dois para a física render o mesmo que o modelo de simulação */
const GAP = 0.45;
const DT = 1 / 120;
export class Engine {
  ball: Ball = { x: 0, y: 0, z: 1, vx: 0, vy: 0, vz: 0, spin: 0, cx: 0 };
  act: [Actor, Actor]; phase: 'pre' | 'toss' | 'live' | 'dead' = 'pre'; t = 0;
  server: Side = 0; court: 0 | 1 = 0; second = false; meter = 0;
  last: Side = 0; bounces = 0; shots = 0; ballOn = false; lastQ = 1; lastForced = 0; lastV = 0;
  events: Ev[] = []; stats: [Stats, Stats] = [zero(), zero()]; winner: Side | -1 = -1; ph: SurfPhys; rallies: number[] = [];
  marks: { x: number; y: number }[] = []; input: Input = { mx: 0, my: 0, shot: null, held: false }; latch = false;
  private acc = 0; private aiShot: { kind: Shot; tx: number; ty: number; pow: number } | null = null; private serveKind: Shot = 'flat';
  constructor(a: Player, b: Player, public surf: Surf, public speed: number, public rng: Rng, human: [boolean, boolean], public diff: Diff = 'pro', bonus: [number[] | null, number[] | null] = [null, null]) {
    this.ph = PHYS[surf]; const mid = (level(a) + level(b)) / 2;
    const mk = (p: Player, f: 1 | -1, h: boolean, bo: number[] | null): Actor => {
      const d = p.form * 0.8 + (p.aff[SURFS.indexOf(surf)] - 65) * 0.13;
      return { p, a: p.a.map((v, i) => clamp((mid + (v + d + (bo?.[i] ?? 0) - mid) * GAP) / 100, 0.05, 1)), f, human: h, x: 0, y: -f * 12.5, vx: 0, vy: 0, prep: 0, armed: null, aimX: 0, aimY: 0, swing: null, run: 0, fat: p.fat, target: null, react: 0, atNet: false, side: 1, settled: 0, g: null, gT: -1, gAt: 0 };
    };
    this.act = [mk(a, 1, human[0], bonus[0]), mk(b, -1, human[1], bonus[1])];
  }
  reset(server: Side, court: 0 | 1, second = false) {
    this.server = server; this.court = court; this.second = second; this.phase = 'pre'; this.t = 0; this.meter = 0; this.bounces = 0; this.shots = 0; this.winner = -1; this.ballOn = false; this.aiShot = null;
    for (const s of [0, 1] as Side[]) {
      const c = this.act[s], [x, y] = this.home(s);
      if (!second) { c.x = x; c.y = y; } c.vx = c.vy = 0; c.armed = null; c.prep = 0; c.target = null; c.atNet = false; c.settled = 0; c.gT = -1; c.swing = null; c.aimX = c.aimY = 0;
    }
  }
  /** posição de espera de cada um no saque */
  home(s: Side): [number, number] {
    const c = this.act[s], side = this.court === 0 ? 1 : -1;
    if (s === this.server) return [c.f * side * 1.0, -c.f * (COURT.L + 0.15)];
    const o = this.act[this.server]; return [-o.f * side * 3.35, -c.f * (COURT.L + (this.surf === 'C' ? 2.1 : this.surf === 'G' ? 0.7 : 1.2) - (this.second ? 0.7 : 0))];
  }
  update(real: number) {
    this.acc += Math.min(real, 0.05) * DIFFS[this.diff].time; let n = 0;
    while (this.acc >= DT && n++ < 12) { this.tick(DT); this.acc -= DT; }
  }
  tick(dt: number) {
    this.t += dt;
    for (const c of this.act) if (c.swing) { c.swing.t += dt; if (c.swing.t > c.swing.dur) c.swing = null; }
    const S = this.act[this.server];
    if (this.phase === 'pre') {
      this.idle(dt);
      if (S.human) { if (this.t > 0.35 && this.input.shot && this.input.held) { this.phase = 'toss'; this.t = 0; this.serveKind = this.input.shot; } } else if (this.t > (this.second ? 1.1 : 1.5)) { this.phase = 'toss'; this.t = 0; }
    } else if (this.phase === 'toss') {
      this.idle(dt); this.meter = this.t / 0.95;
      if (S.human) { S.aimX = this.input.mx; S.aimY = this.input.my; if ((!this.input.held && this.meter > 0.15) || this.meter > 1.12) this.serve(); } else if (this.meter >= 0.78) this.serve();
    } else {
      if (this.ballOn) this.fly(dt);
      for (const s of [0, 1] as Side[]) this.move(s, dt);
    }
  }
  private idle(dt: number) {
    for (const s of [0, 1] as Side[]) {
      const c = this.act[s];
      if (c.human && s !== this.server) this.drive(c, this.input.mx, this.input.my, dt, 0.7); else { const [x, y] = this.home(s); this.goTo(c, x, y, dt, 0.8); }
      c.y = c.f > 0 ? Math.min(c.y, s === this.server ? -COURT.L : -COURT.S) : Math.max(c.y, s === this.server ? COURT.L : COURT.S);
    }
  }
  private serve() {
    const s = this.server, c = this.act[s], side = this.court === 0 ? 1 : -1, r = this.rng;
    let kind = c.human ? this.serveKind : this.second ? (r.chance(0.7) ? 'top' : 'slice') : r.chance(0.68) ? 'flat' : r.chance(0.5) ? 'slice' : 'top';
    if (kind === 'lob' || kind === 'drop') kind = 'top';
    const tq = c.human ? clamp(1 - Math.max(0, Math.abs(this.meter - 0.78) - 0.035) / 0.3, 0, 1) : 1;
    const h = c.p.h / 100 * 1.5, pow = c.a[A.SP], acc = c.a[A.SA];
    // lado: T (centro) ou aberto. Na mira humana, a direção é a da tela.
    const inward = -c.f * side; let u: number;
    if (c.human) { const m = clamp(c.aimX, -1, 1); u = m === 0 ? 0.55 : (m * inward > 0 ? lerp(0.55, 0.9, Math.abs(m)) : lerp(0.55, 0.12, Math.abs(m))); }
    else u = this.second ? r.range(0.3, 0.75) : r.chance(0.5) ? r.range(0.08, 0.2) : r.range(0.8, 0.92);
    const K = kind === 'flat' ? { v: lerp(38, 63, pow), sp: 0.08, cl: 0.06, cx: 0, d: 5.7, m: 1 } : kind === 'slice' ? { v: lerp(32, 51, pow), sp: 0.3, cl: 0.13, cx: -c.f * (c.p.hand === 'D' ? 1 : -1) * 5, d: 5.4, m: 0.82 } : { v: lerp(29, 46, pow), sp: 0.85, cl: 0.32, cx: c.f * (c.p.hand === 'D' ? 1 : -1) * 2, d: 5.35, m: 0.66 };
    const safe = this.second && !c.human ? 0.9 : 1, b = this.ball;
    Object.assign(b, { x: c.x + c.f * 0.25, y: c.y + c.f * 0.35, z: h, spin: K.sp, cx: K.cx });
    const v = solve(b, inward * u * COURT.W, c.f * K.d, K.v * safe * (0.82 + 0.18 * tq), K.sp, K.cl, K.cx);
    const e = (0.0105 + 0.02 * (1 - acc)) * K.m * (this.second && !c.human ? 0.72 : 1) * (1 + 1.6 * (1 - tq)) * (1 + Math.max(0, c.fat - 45) * 0.006) * (c.human ? 1 - DIFFS[this.diff].help : 1);
    this.launch(v, e, e * 0.95); this.last = s; this.shots = 1; this.bounces = 0; this.phase = 'live'; this.t = 0;
    const st = this.stats[s]; if (!this.second) st.first++; this.lastV = Math.hypot(b.vx, b.vy, b.vz); st.top = Math.max(st.top, this.lastV * 3.6);
    c.swing = { t: 0, dur: 0.7, kind: 'serve', z: h, side: 1 }; this.lastForced = 0; this.aim(1 - s as Side);
    this.events.push({ k: 'hit', v: this.lastV, who: s, shot: 'serve', q: tq });
  }
  private launch(v: { vx: number; vy: number; vz: number }, yaw: number, pitch: number) {
    const b = this.ball, r = this.rng, a = r.norm(0, yaw), c = Math.cos(a), s = Math.sin(a), sp = Math.hypot(v.vx, v.vy);
    b.vx = v.vx * c - v.vy * s; b.vy = v.vx * s + v.vy * c; b.vz = v.vz + r.norm(0, pitch) * sp; this.ballOn = true;
  }
  /** depois de cada golpe, quem recebe demora um instante para reagir */
  private aim(s: Side) {
    const c = this.act[s], o = this.act[1 - s]; c.target = null; c.armed = c.human ? c.armed : null; c.settled = 0; if (!c.human) c.prep = 0;
    c.react = (this.shots === 1 ? 0.13 : 0.16) + 0.14 * (1 - (this.shots === 1 ? c.a[A.RT] : c.a[A.TAC])) + (c.human ? 0 : DIFFS[this.diff].react); this.aiShot = null; o.target = null; o.armed = null; o.prep = 0;
  }
  private fly(dt: number) {
    const b = this.ball, y0 = b.y, x0 = b.x, z0 = b.z; stepBall(b, dt);
    if (y0 * b.y < 0) {
      const k = y0 / (y0 - b.y), xn = lerp(x0, b.x, k), zn = lerp(z0, b.z, k);
      if (zn < netH(xn) && Math.abs(xn) < 5.1) { b.y = Math.sign(y0) * 0.12; b.vy *= -0.12; b.vx *= 0.2; b.vz = Math.min(b.vz, 0) * 0.3; b.spin = 0; this.events.push({ k: 'net' }); if (this.phase === 'live') this.shots === 1 ? this.fault() : this.end(1 - this.last as Side, 'erro'); }
    }
    if (b.z <= 0 && b.vz < 0) {
      const live = this.phase === 'live'; let ok = true;
      if (live) {
        this.bounces++;
        if (this.bounces === 1) {
          const f = this.act[this.last].f, deep = b.y * f, R = 0.035;
          if (this.shots === 1) { const side = this.court === 0 ? 1 : -1, inward = -f * side; ok = deep > 0 && deep <= COURT.S + R && b.x * inward >= -R && b.x * inward <= COURT.W + R; }
          else ok = deep > 0 && deep <= COURT.L + R && Math.abs(b.x) <= COURT.W + R;
          this.marks.push({ x: b.x, y: b.y }); if (this.marks.length > 70) this.marks.shift();
          if (ok && this.shots === 1) { if (!this.second) this.stats[this.server].firstIn++; }
        }
      }
      this.events.push({ k: 'bounce', x: b.x, y: b.y, in: ok });
      bounce(b, this.ph, this.speed, () => this.rng.next());
      if (live) {
        if (!ok) this.shots === 1 ? this.fault() : this.end(1 - this.last as Side, 'erro');
        else if (this.bounces === 2) this.end(this.last, this.shots === 1 ? 'ace' : 'winner');
      }
    }
    if (Math.abs(b.y) > 19 || Math.abs(b.x) > 11) { b.vx *= -0.2; b.vy *= -0.2; b.x = clamp(b.x, -11, 11); b.y = clamp(b.y, -19, 19); if (this.phase === 'live') this.end(this.bounces ? this.last : (1 - this.last) as Side, this.bounces ? (this.shots === 1 ? 'ace' : 'winner') : 'erro'); }
  }
  private fault() {
    if (this.second) { this.stats[this.server].df++; this.events.push({ k: 'fault', double: true }); this.end(1 - this.server as Side, 'dupla'); }
    else { this.events.push({ k: 'fault', double: false }); this.phase = 'dead'; this.t = 0; this.winner = -1; }
  }
  private end(w: Side, why: Why) {
    if (this.phase !== 'live') return; this.phase = 'dead'; this.t = 0; this.winner = w;
    if (why === 'erro' && this.lastForced > 0.42) why = 'forçado';
    if (why === 'ace') this.stats[w].aces++; else if (why === 'winner') this.stats[w].win++; else if (why === 'erro') this.stats[1 - w].ue++;
    this.rallies.push(this.shots); this.events.push({ k: 'point', w, why });
  }
  // ---- movimento ----
  vmax(c: Actor) { return (4.5 + 2.3 * c.a[A.SPD]) * this.ph.vmax * (1 - Math.max(0, c.fat - 50) * 0.003); }
  private drive(c: Actor, mx: number, my: number, dt: number, k = 1) {
    const l = Math.hypot(mx, my), vm = this.vmax(c) * k; if (l > 1) { mx /= l; my /= l; }
    const tx = mx * vm, ty = my * vm, dx = tx - c.vx, dy = ty - c.vy, d = Math.hypot(dx, dy);
    const braking = tx * c.vx + ty * c.vy < 0 || Math.hypot(tx, ty) < Math.hypot(c.vx, c.vy) - 0.1, a = (braking ? this.ph.dec : this.ph.acc) * (0.85 + 0.25 * c.a[A.SPD]);
    const m = d > 0 ? Math.min(1, (a * dt) / d) : 0; c.vx += dx * m; c.vy += dy * m;
    c.x = clamp(c.x + c.vx * dt, -8.2, 8.2); c.y += c.vy * dt; const lim = 16.4, ny = clamp(c.y * -c.f, 1.1, lim); c.y = -c.f * ny; c.run += Math.hypot(c.vx, c.vy) * dt;
  }
  private goTo(c: Actor, x: number, y: number, dt: number, k = 1) {
    const dx = x - c.x, dy = y - c.y, d = Math.hypot(dx, dy), vm = this.vmax(c) * k, stop = Math.sqrt(2 * this.ph.dec * 0.8 * d);
    if (d < 0.04) { this.drive(c, 0, 0, dt); return; } const s = Math.min(1, stop / vm); this.drive(c, (dx / d) * s, (dy / d) * s, dt, k);
  }
  /** melhor ponto de contato: onde dá tempo de chegar com a bola em altura boa */
  intercept(s: Side) {
    const c = this.act[s]; if (c.gT === this.shots * 10 + this.bounces && this.t - c.gAt < 0.06) return c.g;
    c.gT = this.shots * 10 + this.bounces; c.gAt = this.t; return (c.g = this.seek(s));
  }
  private seek(s: Side): { x: number; y: number; t: number; z: number; bx: number; late: number; out?: boolean } | null {
    const c = this.act[s], b: Ball = { ...this.ball }; let bn = this.bounces, best = null as any, bc = 1e9; const fh = c.f * (c.p.hand === 'D' ? 1 : -1), vm = this.vmax(c);
    const nearNet = Math.abs(c.y) < 6.5; let landIn = true;
    for (let t = 0; t < 3.2; t += 1 / 50) {
      stepBall(b, 1 / 50);
      if (b.z <= 0 && b.vz < 0) { bn++; if (bn === 1) landIn = Math.abs(b.x) < COURT.W + 0.12 && Math.abs(b.y) < COURT.L + 0.15; if (bn >= 2) break; bounce(b, { ...this.ph, bad: 0 }, this.speed, () => 0.5); }
      const own = b.y * -c.f; if (own < 0.6 || own > 17.8 || b.z > 2.75) continue;
      if (bn === 0 && (this.shots === 1 || (!nearNet && (b.z < 2.1 || own > 7.5)))) continue;
      const side = Math.abs(b.x - c.x) > 0.5 ? Math.sign(b.x - c.x) : fh, sx = b.x - side * 0.85, sy = b.y - c.f * 0.45;
      const need = Math.hypot(sx - c.x, sy - c.y), can = vm * Math.max(0, t - 0.13), late = Math.max(0, need - can);
      const smash = bn === 0 && b.z > 1.9;
      const cost = late * 4 + Math.abs(b.z - (smash ? 2.4 : 1.05)) * (smash ? 0.4 : 1.1) + t * (0.5 + (nearNet ? 0.8 : 0)) + Math.max(0, own - 13.5) * 0.12;
      if (cost < bc) { bc = cost; best = { x: sx, y: sy, t, z: b.z, bx: b.x, late }; }
    }
    if (best && !landIn && this.bounces === 0 && !nearNet) best.out = true;
    return best;
  }
  private move(s: Side, dt: number) {
    const c = this.act[s], mine = this.phase === 'live' && this.last !== s, inp = this.input;
    if (c.react > 0) c.react -= dt;
    if (c.human) {
      if (!inp.held) this.latch = false;
      if (inp.shot && !c.armed && mine && !this.latch) { c.armed = inp.shot; c.prep = 0; }
      if (c.armed) { c.prep += dt; if (inp.held || c.prep < 0.12) { c.aimX = inp.mx; c.aimY = inp.my; } }
      if (c.armed && mine) {
        // armado: a direção vira mira e o jogador se ajusta sozinho, só a distâncias curtas
        const g = this.intercept(s); if (g) { const d = Math.hypot(g.x - c.x, g.y - c.y); this.goTo(c, g.x, g.y, dt, d < 2.2 ? 0.92 : 0.7); } else this.drive(c, 0, 0, dt);
      } else this.drive(c, inp.mx, inp.my, dt);
    } else if (mine) {
      if (c.react > 0) this.drive(c, 0, 0, dt);
      else {
        const g = this.intercept(s); if (g && !g.out) { c.target = g; this.goTo(c, g.x, g.y, dt); if (Math.hypot(g.x - c.x, g.y - c.y) < 0.7) c.settled += dt; if (!c.armed) c.armed = 'top'; c.prep = c.settled + 0.12; }
        else if (g?.out) { c.armed = null; this.drive(c, 0, 0, dt); } else this.drive(c, 0, 0, dt);
      }
    } else {
      // recuperação: bissetriz dos ângulos do adversário
      const o = this.act[1 - s]; const base = c.p.style === 'D' ? 1.9 : this.surf === 'C' ? 1.6 : 0.9; const x = c.atNet ? this.ball.x * 0.3 : clamp(-(o.target?.x ?? this.ball.x) * 0.14, -1, 1), y = -c.f * (c.atNet ? 2.7 : COURT.L + base);
      this.goTo(c, x, y, dt, 0.86);
    }
    if (mine && this.ballOn) this.tryHit(s, c);
  }
  private tryHit(s: Side, c: Actor) {
    const b = this.ball, plane = c.y + c.f * 0.45; const past = (b.y - plane) * -c.f; // >0: já passou
    if (past < 0 || past > 0.75 || !c.armed || c.react > 0) return;
    if (this.shots === 1 && this.bounces === 0) return;
    const off = b.x - c.x, reach = 1.55 + (c.p.h - 185) * 0.006; if (Math.abs(off) > reach || b.z > 2.9 + (c.p.h - 185) * 0.01) return;
    this.hit(s, c, off, reach);
  }
  private hit(s: Side, c: Actor, off: number, reach: number) {
    const b = this.ball, r = this.rng, fhSide = c.f * (c.p.hand === 'D' ? 1 : -1), jam = Math.abs(off) < 0.3; const fh = jam || Math.sign(off) === fhSide;
    const vol = this.bounces === 0, smash = vol && b.z > 1.85, d = Math.abs(off), vin = Math.hypot(b.vx, b.vy), ab = c.a;
    const sp = Math.hypot(c.vx, c.vy) / this.vmax(c), hiK = c.p.bh === 1 && !fh ? 0.55 : 0.34;
    let bad = Math.max(0, (0.5 - d) / 0.5) * 0.3 + clamp((d - 1.05) / (reach - 1.05), 0, 1) * 0.5 + (smash ? 0 : Math.max(0, b.z - 1.4) * hiK) + Math.max(0, 0.4 - b.z) * 0.7 + sp * 0.26 * (1.25 - ab[A.SPD] * 0.5) + (1 - clamp(c.prep / 0.42, 0, 1)) * 0.34;
    bad += Math.max(0, (vin - 13) / 20) * (this.shots === 1 ? 2.2 - ab[A.RT] : 1.0 - ab[A.FOC] * 0.72) * 0.95;
    const q = clamp(1 - bad + (c.human ? DIFFS[this.diff].help : 0), 0.06, 1);
    let kind: Shot, tx: number, ty: number, pow: number; const skill0 = smash ? (ab[A.VO] + ab[A.SP]) / 2 : vol ? ab[A.VO] : fh ? ab[A.FH] : ab[A.BH];
    if (c.human) {
      kind = c.armed!; const S = SHOTS[kind]; pow = clamp(c.prep / 0.95, 0.15, 1); tx = clamp(c.aimX, -1, 1) * (kind === 'drop' ? 3.1 : 3.45); ty = S.depth + (kind === 'drop' || kind === 'lob' ? 0 : c.aimY > 0.3 ? 0.9 * c.aimY : c.aimY < -0.3 ? 2.6 * c.aimY : 0);
    } else ({ kind, tx, ty, pow } = this.decide(s, c, q, fh, vol, smash));
    const S = SHOTS[kind], skill = kind === 'slice' ? ab[A.SL] * 0.65 + skill0 * 0.35 : kind === 'drop' || kind === 'lob' ? ab[A.TO] * 0.7 + skill0 * 0.3 : skill0;
    const cap = skill * 0.62 + ab[A.STR] * 0.16 + 0.12; let v = lerp(S.v0, S.v1, clamp(cap * (0.5 + 0.5 * pow) * (0.62 + 0.38 * q), 0, 1)), spin = S.spin, clear = S.clear * (vol ? 0.4 : 1);
    if (smash) { v = lerp(30, 48, skill); spin = 0.1; clear = 0.15; ty = 8; } else if (vol && kind !== 'drop' && kind !== 'lob') { v = lerp(17, 27, skill * (0.6 + 0.4 * pow)); spin = -0.25; ty = Math.min(ty, 8.6); }
    const f = this.act[1 - s], tired = Math.max(0, c.fat - 45) * 0.007; const over = kind === 'top' || kind === 'flat' ? Math.max(0, pow - 0.55) * 0.75 : 0;
    const e = (0.0135 + 0.034 * (1 - skill) ** 1.15) * S.risk * (1 + 4.4 * (1 - q) ** 1.5 + over + tired + Math.max(0, this.shots - 9) * 0.05) * (smash ? 0.7 : 1) * (c.human ? 1 - DIFFS[this.diff].help * 1.5 : DIFFS[this.diff].ai) * (1.12 - 0.2 * ab[A.FOC]);
    Object.assign(b, { spin, cx: 0 }); const z = Math.max(0.12, b.z); b.z = z;
    const sol = solve(b, tx, c.f * ty, v, spin, clear * (0.75 + 0.35 * q)); this.launch(sol, e, e * 0.82);
    if (c.human) this.latch = true;
    this.last = s; this.shots++; this.bounces = 0; this.lastQ = q; this.lastForced = 1 - q; this.lastV = Math.hypot(b.vx, b.vy, b.vz);
    c.swing = { t: 0, dur: 0.55, kind: smash ? 'smash' : vol ? 'vol' : fh ? 'fh' : 'bh', z, side: Math.sign(off) || fhSide }; c.side = Math.sign(off) || 1;
    c.atNet = !c.human && (vol || (Math.abs(c.y) < 8.6 && kind !== 'lob' && q > 0.5 && (c.p.style === 'V' || r.chance(0.25 + ab[A.VO] * 0.5))) || (c.p.style === 'V' && q > 0.75 && r.chance(this.surf === 'G' ? 0.35 : 0.12)));
    c.fat = Math.min(100, c.fat + 0.055 * (1.45 - ab[A.STA]) * (this.surf === 'C' ? 1.15 : 1)); void f;
    this.events.push({ k: 'hit', v: this.lastV, who: s, shot: kind, q }); this.aim(1 - s as Side);
  }
  /** escolha de golpe da IA conforme estilo, posição e qualidade do contato */
  private decide(_s: Side, c: Actor, q: number, fh: boolean, vol: boolean, smash: boolean) {
    const r = this.rng, o = this.act[1 - _s], st = c.p.style, tac = c.a[A.TAC], open = o.x > 0 ? -1 : 1, oppNet = Math.abs(o.y) < 6; const in_ = Math.abs(c.y);
    const read = r.chance(0.45 + 0.5 * tac); let dir = read && Math.abs(o.x) > 0.7 ? open : r.chance(0.62) ? -Math.sign(this.ball.x || 1) : Math.sign(this.ball.x || 1);
    let agg = (st === 'A' ? 0.68 : st === 'S' ? 0.66 : st === 'V' ? 0.6 : st === 'T' ? 0.54 : 0.36) + (q - 0.72) * 0.9 + (in_ < 10.5 ? 0.2 : 0) + (fh ? 0.06 : -0.06) + r.norm(0, 0.12); agg = clamp(agg, 0, 1);
    let kind: Shot = 'top', w = lerp(1.7, 3.35, agg), depth = lerp(8.7, 9.6, agg);
    if (smash) return { kind: 'flat' as Shot, tx: dir * 2.6, ty: 8, pow: 1 };
    if (vol) { if (this.ball.z > 0.6 && r.chance(0.12 + c.a[A.TO] * 0.18)) return { kind: 'drop' as Shot, tx: dir * 2.6, ty: 2.6, pow: 0.4 }; return { kind: 'flat' as Shot, tx: dir * lerp(1.8, 3.2, agg), ty: 8.2, pow: 0.7 }; }
    if (oppNet) { if (r.chance(q < 0.5 ? 0.5 : 0.22)) return { kind: 'lob' as Shot, tx: dir * 1.5, ty: 9.7, pow: 0.5 }; kind = r.chance(0.5) ? 'flat' : 'top'; w = 3.3; depth = 7.6; return { kind, tx: dir * w, ty: depth, pow: 0.85 }; }
    if (q < 0.4) { kind = r.chance(0.6) ? 'slice' : r.chance(0.35) ? 'lob' : 'top'; return { kind, tx: dir * 1.1, ty: 8.8, pow: 0.3 }; }
    if (in_ < 12 && in_ > 7 && q > 0.75 && Math.abs(o.y) > 12.6 && r.chance((this.surf === 'C' ? 0.07 : 0.05) * (0.4 + c.a[A.TO]) * (st === 'T' ? 1.6 : 1))) return { kind: 'drop' as Shot, tx: dir * 2.7, ty: 2.7, pow: 0.4 };
    if (agg > 0.72 && r.chance(this.surf === 'G' || this.surf === 'I' ? 0.55 : 0.38)) kind = 'flat'; else if (!fh && r.chance((c.p.bh === 1 ? 0.3 : 0.1) + c.a[A.SL] * 0.12 + (this.surf === 'G' ? 0.12 : 0))) { kind = 'slice'; }
    return { kind, tx: dir * w + r.norm(0, 0.25), ty: depth, pow: lerp(0.45, 1, agg) };
  }
}
export const TICK = DT;
