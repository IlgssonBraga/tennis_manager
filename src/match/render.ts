import type { Surf } from '../core/types';
import type { Engine } from './engine';
import { COURT, netH } from './physics';
import { drawFigure, type Kit, type Proj } from './figure';
import { Rng } from '../core/rng';

export interface Look { court: string; out: string; line: string; wall: string; wall2: string; band?: string }
const LOOKS: Record<Surf, Look> = {
  H: { court: '#3a6f9c', out: '#5f8f6c', line: '#f3f4ee', wall: '#24453a', wall2: '#1c372f' },
  C: { court: '#c4643c', out: '#b7572f', line: '#f3ebdf', wall: '#2f4a3c', wall2: '#263d31' },
  G: { court: '#6f9a4b', out: '#5d883e', line: '#f5f6ee', wall: '#23402d', wall2: '#1b3323', band: '#7aa554' },
  I: { court: '#4a7487', out: '#2e4b59', line: '#eef2f1', wall: '#1b2a31', wall2: '#142026' },
};
/** quadras famosas têm cor própria */
const CITY: Record<string, Partial<Look>> = {
  Melbourne: { court: '#2f86b8', out: '#4fa3cc', wall: '#1d4f73', wall2: '#173f5c' }, 'Nova York': { court: '#3b64a0', out: '#5c8e63' }, 'Indian Wells': { court: '#6a5f95', out: '#5c8a68' }, Miami: { court: '#2b6ea6', out: '#3f97a5' },
  Turim: { court: '#2d5f9e', out: '#26404f' }, Paris: {}, Dubai: { court: '#3b6fae', out: '#5b9470' }, Xangai: { court: '#4b61a0', out: '#5b9470' }, Acapulco: { court: '#2f6fb0', out: '#2f8a9a' }, Dallas: { court: '#33557a', out: '#7a868c' },
};
export const lookOf = (s: Surf, city: string): Look => ({ ...LOOKS[s], ...(s === 'H' || city === 'Turim' ? CITY[city] ?? {} : {}) });

export class Renderer {
  bg = document.createElement('canvas'); w = 0; h = 0; dpr = 1; portrait = false; P!: Proj; trail: [number, number, number][] = []; dust: { x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number }[] = [];
  flash: { x: number; y: number; t: number; in: boolean } | null = null; markN = 0;
  constructor(public cv: HTMLCanvasElement, public surf: Surf, public city: string, public tier: 0 | 1 | 2, public kits: [Kit, Kit]) {}
  resize() {
    const r = this.cv.getBoundingClientRect(); this.dpr = Math.min(2, devicePixelRatio || 1); this.w = Math.round(r.width); this.h = Math.round(r.height); if (!this.w || !this.h) return;
    for (const c of [this.cv, this.bg]) { c.width = this.w * this.dpr; c.height = this.h * this.dpr; }
    const { w, h } = this, po = (this.portrait = h > w * 1.05), H = po ? 20 : 9.6, D = po ? 25 : 26, th = Math.atan(H / (D + (po ? 1 : 3))), c = Math.cos(th), s = Math.sin(th);
    const du = (y: number, z = 0): [number, number] => { const dy = y + D, dz = z - H; return [dy * c - dz * s, dy * s + dz * c]; };
    const [dn] = du(-12.5), fw = ((po ? 0.495 : 0.4) * w * dn) / (po ? 5.9 : 7.2), [n1, u1] = du(-15.6), [n2, u2] = du(12.5), fh = ((po ? 0.66 : 0.72) * h) / (u2 / n2 - u1 / n1), f = Math.min(fw, fh);
    const cy = h * (po ? 0.78 : 0.985) + (f * u1) / n1;
    this.P = (x, y, z) => { const [d, u] = du(y, z); const k = f / d; return [w / 2 + k * x, cy - k * u, k]; };
    this.drawBg();
  }
  private poly(g: CanvasRenderingContext2D, pts: [number, number, number][], col: string) { g.fillStyle = col; g.beginPath(); pts.forEach((p, i) => { const [x, y] = this.P(...p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); }
  private drawBg() {
    const g = this.bg.getContext('2d')!, L = lookOf(this.surf, this.city), r = new Rng(77), { w, h, surf, tier } = this; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const indoor = surf === 'I', B = 19.5, X = 10.2; g.fillStyle = indoor ? '#10181c' : tier === 0 ? '#c9d8dc' : '#b9ccd3'; g.fillRect(0, 0, w, h);
    const rect = (x0: number, y0: number, x1: number, y1: number, col: string) => this.poly(g, [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], col);
    // fundo: árvores no circuito menor, arquibancada nos maiores
    if (tier === 0 && !indoor) { for (let i = 0; i < 40; i++) { const x = r.range(-30, 30), [sx, sy, k] = this.P(x, B + 9, 0); g.fillStyle = r.pick(['#5e7f63', '#527257', '#6b8b6c']); g.beginPath(); g.ellipse(sx, sy - 3.4 * k, r.range(1.6, 3) * k, r.range(2.6, 4.6) * k, 0, 0, 7); g.fill(); } this.poly(g, [[-40, B + 8, 0], [40, B + 8, 0], [40, B + 8, 2.4], [-40, B + 8, 2.4]], '#4f6d54'); }
    this.poly(g, [[-60, -14.5, 0], [60, -14.5, 0], [60, B + 8, 0], [-60, B + 8, 0]], tier === 0 ? '#8c9a83' : L.wall2);
    const rows = tier === 0 ? 0 : tier === 1 ? 5 : 15, crowd = ['#d9cdb8', '#b8533d', '#eceae2', '#3e5f78', '#c9a46b', '#6f7f77', '#2b3136', '#d8b9a0', '#8d4a3c', '#f0ddc4'];
    const seat = (i: number) => (i % 2 ? '#3a4a50' : '#34434a');
    for (let i = rows - 1; i >= 0; i--) {
      const y = B + 0.4 + i * 0.85, z = 2 + i * 0.55; this.poly(g, [[-X - 9, y, z - 0.6], [X + 9, y, z - 0.6], [X + 9, y, z + 0.35], [-X - 9, y, z + 0.35]], seat(i));
      for (let x = -X - 8.6; x < X + 8.6; x += 0.56) if (r.chance(tier === 1 ? 0.5 : 0.9)) { const [sx, sy, k] = this.P(x + r.range(-0.08, 0.08), y, z + 0.5); g.fillStyle = r.pick(crowd); g.fillRect(sx - 0.17 * k, sy - 0.05 * k, 0.34 * k, 0.5 * k); g.fillStyle = r.pick(['#e6bd9c', '#c98f68', '#8d5a3b', '#f0cdb0', '#5d3a26']); g.beginPath(); g.arc(sx, sy - 0.12 * k, 0.125 * k, 0, 7); g.fill(); }
    }
    for (const sd of [-1, 1]) for (let i = (tier === 2 ? 9 : 0) - 1; i >= 0; i--) { const x = X + 0.4 + i * 0.85, z = 1.4 + i * 0.5; this.poly(g, [[sd * x, -13, z - 0.6], [sd * x, B, z - 0.6], [sd * (x + 0.85), B, z], [sd * (x + 0.85), -13, z]], seat(i)); for (let y = -12; y < B; y += 0.62) if (r.chance(0.88)) { const [sx, sy, k] = this.P(sd * (x + 0.3), y, z + 0.35); g.fillStyle = r.pick(crowd); g.fillRect(sx - 0.17 * k, sy - 0.05 * k, 0.34 * k, 0.5 * k); g.fillStyle = r.pick(['#e6bd9c', '#c98f68', '#8d5a3b', '#f0cdb0']); g.beginPath(); g.arc(sx, sy - 0.12 * k, 0.12 * k, 0, 7); g.fill(); } }
    rect(-X, -24, X, B, L.out);
    if (surf === 'G') { for (let i = 0; i < 14; i++) if (i % 2) rect(-COURT.D, -COURT.L + (i * COURT.L * 2) / 14, COURT.D, -COURT.L + ((i + 1) * COURT.L * 2) / 14, L.band!); else rect(-COURT.D, -COURT.L + (i * COURT.L * 2) / 14, COURT.D, -COURT.L + ((i + 1) * COURT.L * 2) / 14, L.court); for (let i = 0; i < 260; i++) { const s = r.chance(0.5) ? 1 : -1, [x, y, k] = this.P(r.norm(0, 1.5), s * (COURT.L + r.norm(0.2, 0.45)), 0); g.fillStyle = 'rgba(168,150,92,.22)'; g.beginPath(); g.ellipse(x, y, 0.3 * k, 0.1 * k, 0, 0, 7); g.fill(); } }
    else rect(-COURT.D, -COURT.L, COURT.D, COURT.L, L.court);
    if (surf === 'C') for (let i = 0; i < 900; i++) { const [x, y, k] = this.P(r.range(-X, X), r.range(-18, B), 0); g.fillStyle = r.chance(0.5) ? 'rgba(90,30,10,.07)' : 'rgba(255,220,190,.08)'; g.beginPath(); g.ellipse(x, y, r.range(0.05, 0.5) * k, 0.05 * k, 0, 0, 7); g.fill(); }
    // paredes
    this.poly(g, [[-X, B, 0], [X, B, 0], [X, B, 1.5], [-X, B, 1.5]], L.wall);
    for (const sd of [-1, 1]) this.poly(g, [[sd * X, -24, 0], [sd * X, B, 0], [sd * X, B, 1.1], [sd * X, -24, 1.1]], L.wall2);
    { const [x, y, k] = this.P(0, B, 0.42); g.fillStyle = 'rgba(255,255,255,.82)'; g.font = `800 ${0.95 * k}px "Sofia Sans Extra Condensed", sans-serif`; g.textAlign = 'center'; g.fillText(this.city.replace(/ \d+$/, '').toUpperCase(), x, y); }
    if (tier === 0 && !indoor) { g.strokeStyle = 'rgba(40,55,50,.4)'; g.lineWidth = 1; for (let x = -X; x <= X; x += 1.7) { const [a, b] = this.P(x, B, 1.5), [c, d] = this.P(x, B, 3.6); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } const [a, b] = this.P(-X, B, 3.6), [c] = this.P(X, B, 3.6); g.beginPath(); g.moveTo(a, b); g.lineTo(c, b); g.stroke(); }
    const ln = (x0: number, y0: number, x1: number, y1: number, t = 0.05) => { if (x0 === x1) rect(x0 - t / 2, y0, x0 + t / 2, y1, L.line); else rect(x0, y0 - t / 2, x1, y0 + t / 2, L.line); };
    const { L: l, W, D, S } = COURT; for (const s of [-1, 1]) { ln(-D, s * l, D, s * l, 0.12); ln(-W, s * S, W, s * S, 0.07); ln(0, s * l - 0.1 * s, 0, s * l); ln(s * W, -l, s * W, l, 0.06); ln(s * D, -l, s * D, l, 0.06); rect(-0.03, s * l - s * 0.25, 0.03, s * l, L.line); } ln(0, -S, 0, S, 0.06);
  }
  private net(g: CanvasRenderingContext2D) {
    const top: [number, number][] = [], bot: [number, number][] = []; for (let x = -5.03; x <= 5.04; x += 0.503) { const a = this.P(x, 0, netH(x)), b = this.P(x, 0, 0); top.push([a[0], a[1]]); bot.push([b[0], b[1]]); }
    g.fillStyle = 'rgba(16,20,22,.42)'; g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); [...bot].reverse().forEach(([x, y]) => g.lineTo(x, y)); g.fill();
    g.strokeStyle = 'rgba(16,20,22,.35)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < top.length; i++) { g.moveTo(...top[i]); g.lineTo(...bot[i]); } for (let k = 1; k < 4; k++) top.forEach(([x, y], i) => { const yy = y + ((bot[i][1] - y) * k) / 4; i ? g.lineTo(x, yy) : g.moveTo(x, yy); }); g.stroke();
    const k = this.P(0, 0, 1)[2]; g.strokeStyle = '#f6f6f1'; g.lineWidth = Math.max(2, 0.07 * k); g.lineCap = 'butt'; g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    g.beginPath(); g.moveTo(...top[10]); g.lineTo(...bot[10]); g.stroke(); g.strokeStyle = '#1b1f21'; g.beginPath(); for (const i of [0, 20]) { g.moveTo(...top[i]); g.lineTo(...bot[i]); } g.stroke();
  }
  onBounce(x: number, y: number, ok: boolean, v: number) {
    this.flash = { x, y, t: 0, in: ok }; if (this.surf === 'I' || this.surf === 'H') return; const n = this.surf === 'C' ? 9 : 5;
    for (let i = 0; i < n; i++) this.dust.push({ x, y, z: 0.02, vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6 + v * 0.05, vz: Math.random() * 1.5 + 0.3, t: 0 });
  }
  draw(e: Engine, dt: number) {
    const g = this.cv.getContext('2d')!, b = e.ball; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.bg, 0, 0); g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.surf === 'C') for (const m of e.marks) { const [x, y, k] = this.P(m.x, m.y, 0); g.fillStyle = 'rgba(96,34,14,.38)'; g.beginPath(); g.ellipse(x, y, 0.07 * k, 0.09 * k, 0, 0, 7); g.fill(); }
    // rastro dos pés no saibro
    if (this.surf === 'C') for (const c of e.act) if (Math.hypot(c.vx, c.vy) > 3.6 && Math.random() < 0.3) this.dust.push({ x: c.x, y: c.y, z: 0.02, vx: c.vx * 0.2, vy: c.vy * 0.2, vz: 0.5, t: 0 });
    // sua bola prevista: círculo discreto no ponto de contato, só com ajuda ligada
    const me = e.act[0]; if (me.human && e.phase === 'live' && e.last === 1 && e.diff !== 'elite') { const it = e.intercept(0); if (it && !it.out) { const [x, y, k] = this.P(it.x, it.y, 0); g.strokeStyle = 'rgba(232,238,92,.8)'; g.lineWidth = Math.max(1.5, 0.05 * k); g.beginPath(); g.ellipse(x, y, 0.45 * k, 0.2 * k, 0, 0, 7); g.stroke(); } }
    const ballDraw = () => {
      const show = e.ballOn || e.phase === 'toss' || e.phase === 'pre'; if (!show) return; let x = b.x, y = b.y, z = b.z; const S = e.act[e.server];
      if (e.phase === 'pre' || e.phase === 'toss') { const L = S.p.hand === 'D' ? 1 : -1, k = e.phase === 'toss' ? e.meter : 0; x = S.x - S.f * 0.12 * L * (1 - k); y = S.y + S.f * 0.42; z = k < 0.25 ? 1 + k * 3 : 1.75 + 2.35 * (1 - ((k - 0.62) / 0.42) ** 2) - 0.35; if (e.phase === 'pre') z = 0.95; }
      const [sx, sy] = this.P(x, y, 0), [bx, by, k] = this.P(x, y, z); g.fillStyle = 'rgba(8,12,14,.32)'; g.beginPath(); g.ellipse(sx, sy, 0.085 * k, 0.045 * k, 0, 0, 7); g.fill();
      if (e.phase === 'live') this.trail.push([bx, by, k]); if (this.trail.length > 7) this.trail.shift(); if (e.phase !== 'live') this.trail.length = 0;
      if (this.trail.length > 2) { g.lineCap = 'round'; for (let i = 1; i < this.trail.length; i++) { g.strokeStyle = `rgba(236,240,120,${(i / this.trail.length) * 0.4})`; g.lineWidth = (0.11 * k * i) / this.trail.length; g.beginPath(); g.moveTo(this.trail[i - 1][0], this.trail[i - 1][1]); g.lineTo(this.trail[i][0], this.trail[i][1]); g.stroke(); } }
      g.fillStyle = '#e6ee4a'; g.strokeStyle = 'rgba(30,40,10,.55)'; g.lineWidth = 1; g.beginPath(); g.arc(bx, by, Math.max(3, 0.085 * k), 0, 7); g.fill(); g.stroke();
    };
    drawFigure(g, this.P, e.act[1], e, 1, this.kits[1]); if (b.y > 0) ballDraw(); this.net(g); if (b.y <= 0 && b.y > me.y) ballDraw(); drawFigure(g, this.P, me, e, 0, this.kits[0]); if (b.y <= 0 && b.y <= me.y) ballDraw();
    for (const d of this.dust) { d.t += dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z = Math.max(0, d.z + d.vz * dt); d.vz -= 3 * dt; const [x, y, k] = this.P(d.x, d.y, d.z); g.fillStyle = this.surf === 'C' ? `rgba(226,150,110,${0.55 * (1 - d.t / 0.7)})` : `rgba(190,205,140,${0.5 * (1 - d.t / 0.7)})`; g.beginPath(); g.arc(x, y, (0.03 + d.t * 0.12) * k, 0, 7); g.fill(); } this.dust = this.dust.filter((d) => d.t < 0.7);
    if (this.flash) { this.flash.t += dt; const f = this.flash, [x, y, k] = this.P(f.x, f.y, 0); if (f.t > 0.45) this.flash = null; else { g.strokeStyle = f.in ? `rgba(255,255,255,${0.7 - f.t * 1.5})` : `rgba(214,48,32,${1 - f.t * 2})`; g.lineWidth = f.in ? 1.5 : 3; g.beginPath(); g.ellipse(x, y, (0.12 + f.t * 0.7) * k, (0.05 + f.t * 0.3) * k, 0, 0, 7); g.stroke(); } }
    // medidores do usuário
    if (me.human && e.server === 0 && e.phase === 'toss') { const [x, y, k] = this.P(me.x, me.y, 0), W = Math.max(84, 1.9 * k), y0 = Math.min(this.h - 16, y + 0.5 * k); g.fillStyle = 'rgba(16,20,22,.8)'; g.fillRect(x - W / 2, y0, W, 9); const m = (v: number) => x - W / 2 + (W * Math.min(1, v / 1.12)); g.fillStyle = '#e6ee4a'; g.fillRect(m(0.745), y0, m(0.815) - m(0.745), 9); g.fillStyle = '#fff'; g.fillRect(m(e.meter) - 1.5, y0 - 3, 3, 15); }
    if (me.human && me.armed && e.last === 1 && e.phase === 'live') { const [x, y, k] = this.P(me.x, me.y, 0), W = Math.max(50, 1.1 * k), p = Math.min(1, me.prep / 0.95), y0 = Math.min(this.h - 14, y + 0.42 * k); g.fillStyle = 'rgba(16,20,22,.75)'; g.fillRect(x - W / 2, y0, W, 5); g.fillStyle = '#e6ee4a'; g.fillRect(x - W / 2, y0, W * p, 5); }
  }
}
