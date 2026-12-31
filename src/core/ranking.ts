import { EVENTS } from '../data/events';
import type { Player, Res } from './types';

const best = (a: number[], n: number) => { a.sort((x, y) => y - x); let s = 0; for (let i = 0; i < n && i < a.length; i++) s += a[i]; return s; };

/**
 * Regra ATP 2027 (9.03 A/B): 4 Slams + 8 Masters 1000 obrigatórios contam sempre que o jogador esteve na chave;
 * os demais resultados completam até 18. Até 3 resultados de Masters podem ser trocados por um 500/250 posterior melhor.
 * O ATP Finals entra por fora.
 */
export function countPoints(res: Res[], from: number, to: number, detail?: Set<Res>): number {
  const mand: Res[] = [], other: Res[] = []; let fin = 0;
  for (const r of res) {
    if (r[0] > to || r[0] <= from) continue;
    const e = EVENTS[r[1]];
    if (e?.cat === 'Finals') { fin += r[2]; detail?.add(r); }
    else if (r[5]) mand.push(r); else if (r[2] > 0 || detail) other.push(r);
  }
  if (mand.length === 0 && !detail) return fin + best(other.map((r) => r[2]), 18);
  mand.sort((a, b) => b[2] - a[2]); other.sort((a, b) => b[2] - a[2]);
  const slots = 18 - mand.length; const used = other.slice(0, Math.max(0, slots)), rest = other.slice(Math.max(0, slots));
  let swaps = 3; const keep: Res[] = [];
  for (const m of [...mand].reverse()) {
    if (swaps > 0 && EVENTS[m[1]].cat === '1000') {
      const i = rest.findIndex((r) => r[2] > m[2] && r[0] > m[0] && (EVENTS[r[1]]?.cat === '500' || EVENTS[r[1]]?.cat === '250'));
      if (i >= 0) { keep.push(rest.splice(i, 1)[0]); swaps--; continue; }
    }
    keep.push(m);
  }
  let s = fin; for (const r of used) { s += r[2]; detail?.add(r); } for (const r of keep) { s += r[2]; detail?.add(r); }
  return s;
}

/** Atualiza pontos e posições. W = segunda-feira da semana W. Resultado com entrada em W vale até W+51. */
export function updateRanking(players: Player[], W: number): Player[] {
  for (const p of players) {
    if (p.res.length && p.res.some((r) => r[0] <= W - 60)) p.res = p.res.filter((r) => r[0] > W - 60);
    p.pts = countPoints(p.res, W - 52, W); p.prev = p.rank;
  }
  const o = [...players].sort((a, b) => b.pts - a.pts || a.prev - b.prev);
  o.forEach((p, i) => { p.rank = i + 1; if (p.pts > 0 && p.rank < p.high) p.high = p.rank; });
  return o;
}
/** Corrida do ano: só resultados da temporada. */
export const racePoints = (p: Player, year: number, W: number) => countPoints(p.res.filter((r) => r[4] === year), -1e9, W + 3);
