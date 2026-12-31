import { A, type Player, SURFS, type Surf } from './types';
import { clamp, type Rng } from './rng';
import { type Format, Score, type Side } from './rules';

/** Comportamento de cada piso. Usado aqui e na física da partida (match/surface.ts). */
interface W { base: number; ws: number; serve: number[]; ret: number[]; rally: number[] }
//                 SP   SA   RT   FH   BH   SL   VO   TO  SPD  STA  STR  FOC  NRV  TAC
const SURF_W: Record<Surf, W> = {
  H: { base: 0.6, ws: 0.5, serve: [.42, .3, 0, .18, 0, 0, .06, 0, 0, 0, .04, 0, 0, 0], ret: [0, 0, .55, .05, .15, 0, 0, 0, .15, 0, 0, .1, 0, 0], rally: [0, 0, 0, .26, .22, .04, .04, .04, .16, .09, .05, .06, 0, .04] },
  C: { base: 0.47, ws: 0.35, serve: [.3, .36, 0, .28, 0, 0, 0, .02, 0, 0, .04, 0, 0, 0], ret: [0, 0, .5, .05, .15, 0, 0, 0, .2, 0, 0, .1, 0, 0], rally: [0, 0, 0, .25, .19, .02, .01, .07, .18, .16, .06, .03, 0, .03] },
  G: { base: 0.76, ws: 0.62, serve: [.45, .3, 0, .1, 0, .02, .12, 0, 0, 0, .01, 0, 0, 0], ret: [0, 0, .6, 0, .12, .08, 0, 0, .1, 0, 0, .1, 0, 0], rally: [0, 0, 0, .22, .18, .13, .15, .06, .12, .02, .03, .05, 0, .04] },
  I: { base: 0.68, ws: 0.56, serve: [.46, .3, 0, .16, 0, 0, .06, 0, 0, 0, .02, 0, 0, 0], ret: [0, 0, .6, .04, .16, 0, 0, 0, .1, 0, 0, .1, 0, 0], rally: [0, 0, 0, .29, .24, .04, .06, .02, .14, .05, .05, .07, 0, .04] },
};
const dot = (a: number[], w: number[]) => { let s = 0; for (let i = 0; i < 14; i++) s += a[i] * w[i]; return s; };
export const K = 0.0165;

export interface Rating { s: number; r: number; g: number; nrv: number; sta: number }
/** Força do jogador num piso: saque, devolução e rali, já com forma, afinidade e fadiga. */
export function rate(p: Player, surf: Surf, bonus?: number[]): Rating {
  const a = bonus ? p.a.map((v, i) => v + bonus[i]) : p.a, w = SURF_W[surf];
  const adj = p.form + (p.aff[SURFS.indexOf(surf)] - 65) * 0.13 - Math.max(0, p.fat - 30) * 0.11;
  return { s: dot(a, w.serve) + adj, r: dot(a, w.ret) + adj, g: dot(a, w.rally) + adj, nrv: a[A.NRV], sta: a[A.STA] };
}
export function pServe(s: Rating, r: Rating, surf: Surf, speed = 0): number {
  const w = SURF_W[surf], x = w.base + speed + K * (w.ws * (s.s - r.r) + (1 - w.ws) * (s.g - r.g));
  return clamp(1 / (1 + Math.exp(-x)), 0.2, 0.93);
}
const hold = (p: number, noAd: boolean) => { const q = 1 - p; const d = noAd ? p : (p * p) / (p * p + q * q); return p ** 4 * (1 + 4 * q + 10 * q * q) + 20 * p ** 3 * q ** 3 * d; };

/** Versão rápida, game a game. */
export function quickMatch(a: Rating, b: Rating, surf: Surf, speed: number, f: Format, rng: Rng): { w: Side; score: string; games: number } {
  const p0 = pServe(a, b, surf, speed), p1 = pServe(b, a, surf, speed), h = [hold(p0, f.noAd), hold(p1, f.noAd)];
  let srv = rng.chance(0.5) ? 1 : 0, games = 0; const sw = [0, 0]; const out: string[] = [];
  const T = f.games === 4 ? 3 : 6;
  while (sw[0] <= f.best / 2 - 0.5 && sw[1] <= f.best / 2 - 0.5) {
    const g = [0, 0]; let tb = '';
    for (;;) {
      if (g[0] === T && g[1] === T) {
        const tgt = sw[0] + sw[1] === f.best - 1 ? f.finalTB : 7; const t = [0, 0]; let n = 0;
        while (!((t[0] >= tgt || t[1] >= tgt) && Math.abs(t[0] - t[1]) >= 2)) { const s = Math.floor((n + 1) / 2) % 2 === 0 ? srv : 1 - srv; const won = rng.chance(s === 0 ? p0 : p1) ? s : 1 - s; t[won]++; n++; }
        const w = t[0] > t[1] ? 0 : 1; g[w]++; srv = 1 - srv; games++; tb = `(${Math.min(t[0], t[1])})`; break;
      }
      g[rng.chance(h[srv]) ? srv : 1 - srv]++; srv = 1 - srv; games++;
      if ((g[0] >= f.games || g[1] >= f.games) && Math.abs(g[0] - g[1]) >= 2) break;
    }
    sw[g[0] > g[1] ? 0 : 1]++; out.push(`${g[0]}-${g[1]}${tb}`);
  }
  return { w: sw[0] > sw[1] ? 0 : 1, score: out.join(' '), games };
}
export const flipScore = (s: string) => s.replace(/(\d+)-(\d+)/g, '$2-$1');

export type Tactic = 'normal' | 'ataque' | 'solido' | 'rede' | 'backhand';
/** Ponto a ponto, com pressão, cansaço e instruções. Lado 0 = usuário. */
export function pointProb(sc: Score, R: [Rating, Rating], surf: Surf, speed: number, tactic: Tactic, me: Player, opp: Player): number {
  const s = sc.server, r = (1 - s) as Side; let p = pServe(R[s], R[r], surf, speed);
  const key = sc.key(); let d = 0; // vantagem para o lado 0
  if (key) d += (R[0].nrv - R[1].nrv) * 0.0016;
  const games = sc.sets.reduce((t, x) => t + x[0] + x[1], 0) + sc.g[0] + sc.g[1];
  if (games > 16) d += (R[0].sta - R[1].sta) * 0.00006 * (games - 16);
  if (tactic === 'ataque') d += (me.a[A.FH] - me.a[A.FOC]) * 0.0009 + (surf === 'C' ? -0.012 : 0.006);
  if (tactic === 'solido') d += (me.a[A.STA] + me.a[A.SPD] - opp.a[A.STA] - opp.a[A.FH]) * 0.0006 + (surf === 'C' ? 0.008 : -0.008);
  if (tactic === 'rede') d += (me.a[A.VO] - opp.a[A.BH]) * 0.0014 + (surf === 'G' ? 0.016 : surf === 'C' ? -0.024 : -0.004);
  if (tactic === 'backhand') d += (opp.a[A.FH] - opp.a[A.BH]) * 0.0014 - 0.006;
  p += s === 0 ? d : -d;
  return clamp(p, 0.15, 0.95);
}
