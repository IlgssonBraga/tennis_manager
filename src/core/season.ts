import { BY_WEEK, EVENTS, fmt, isITF, isTour } from '../data/events';
import { NATIONS } from '../data/nations';
import { ageOf, evolve, initialPopulation, makeJunior, POP } from './population';
import { racePoints, updateRanking } from './ranking';
import { clamp, Rng } from './rng';
import { createKO, createRR, entryWeek, type Live, outcomes, playRound } from './tournament';
import { type Cat, type Ev, type Player, SURFS } from './types';
import type { UserState } from './career';

export interface World {
  v: number; seed: number; W: number; nextId: number; players: Player[]; me: number;
  /** corte do ano anterior por evento: [ranking do último direto, último do quali] */
  cuts: Record<number, [number, number]>;
  champs: Record<number, Record<number, [number, number, string]>>;
  names: Record<number, [string, string, string]>; // aposentados citados na história
  no1: [number, number][]; // [semana, id] a cada troca de nº 1
  lastWeek: { ev: number; champ: number; fin: number; score: string }[];
  user: UserState | null;
  /** torneio do usuário em andamento e inscrições da semana */
  live: Live | null; ents: [number, number[]][] | null; played: number;
  lastLive: Live | null;
}
export const yearOf = (W: number) => 2027 + Math.floor(W / 52);
export const wk = (W: number) => ((W % 52) + 52) % 52;
export const mapOf = (w: World) => { const m = new Map<number, Player>(); for (const p of w.players) m.set(p.id, p); return m; };

/** centro de ranking atraído por cada categoria */
const CENTER: Record<Cat, number> = { GS: 60, '1000': 40, '500': 34, '250': 64, Finals: 1, NextGen: 1, CH175: 72, CH125: 135, CH100: 175, CH75: 250, CH50: 350, M25: 620, M15: 1150 };
const WIDTH: Partial<Record<Cat, number>> = { '500': 0.95, '250': 0.85, M15: 0.8 };

export interface Entries { ev: Ev; list: number[] }
/** Decide quem joga o quê na semana. Listas em ordem de ranking; o corte surge da concorrência. */
export function buildEntries(w: World, rng: Rng, skipMe = true): Map<number, number[]> {
  const W = w.W, evs = BY_WEEK[wk(W)].filter((e) => e.cat !== 'Finals' && e.cat !== 'NextGen'); const out = new Map<number, number[]>(); const cap = new Map<number, number>();
  for (const e of evs) { const f = fmt(e); out.set(e.id, []); cap.set(e.id, isITF(e.cat) ? e.draw + 6 : e.draw + f.qsize - f.q + 1); }
  const big = evs.find((e) => e.cat === 'GS' || e.cat === '1000'); const idle: Player[] = [];
  const order = [...w.players].sort((a, b) => a.rank - b.rank);
  for (const p of order) {
    if (p.busy > W || p.inj > 0 || (skipMe && p.id === w.me)) continue;
    const r = p.rank;
    if (big) { const c = cap.get(big.id)!, l = out.get(big.id)!; if (l.length < c && rng.chance(big.cat === 'GS' ? 0.98 : big.mand ? 0.96 : 0.86)) { l.push(p.id); continue; } if (r < 90) continue; }
    const will = clamp((r <= 10 ? 0.42 : r <= 120 ? 0.72 : r <= 500 ? 0.68 : 0.52) - Math.max(0, p.fat - 35) * 0.018, 0.04, 0.9);
    if (!rng.chance(will)) { if (r > 60) idle.push(p); continue; }
    let bs = 0, be: Ev | null = null; const lr = Math.log(r), cont = NATIONS[p.nat].cont;
    for (const e of evs) {
      if (e === big || out.get(e.id)!.length >= cap.get(e.id)!) continue;
      const z = (lr - Math.log(CENTER[e.cat])) / (WIDTH[e.cat] ?? 0.62);
      let s = Math.exp(-0.5 * z * z) * (1 + (p.aff[SURFS.indexOf(e.surf)] - 62) * 0.018);
      if (e.nat === p.nat) s *= 1.9; else if (NATIONS[e.nat].cont === cont) s *= 1.25; else if (r > 300) s *= 0.6;
      if (r <= 50 && !isTour(e.cat)) s *= 0.12; else if (r <= 140 && isTour(e.cat)) s *= 2.2;
      s *= rng.range(0.5, 1.5); if (s > bs) { bs = s; be = e; }
    }
    if (be && bs > 0.02) out.get(be.id)!.push(p.id); else if (r > 60) idle.push(p);
  }
  // completa os torneios menores com quem estava parado
  for (const e of evs) { const l = out.get(e.id)!, c = isITF(e.cat) ? 56 : cap.get(e.id)! - 3; if (isTour(e.cat) && l.length >= c - 6) continue;
    // nos ITF o quali é preenchido por quem tem pouco ou nenhum ponto
    const min = isTour(e.cat) ? 60 : isITF(e.cat) ? (e.cat === 'M15' ? 1350 : 1050) : CENTER[e.cat] * 0.7;
    for (let i = 0; i < idle.length && l.length < c; i++) if (idle[i].rank >= min && idle[i].fat < 60) { l.push(idle[i].id); idle.splice(i--, 1); } }
  return out;
}

export interface FieldInfo { live: Live; meStatus?: 'direct' | 'wc' | 'qualy' | 'out' }
/** Divide inscritos em direto, wild card e quali; cria a chave. */
export function openEvent(w: World, e: Ev, ids: number[], get: (i: number) => Player, rng: Rng): FieldInfo {
  const f = fmt(e), l = [...ids].sort((a, b) => get(a).rank - get(b).rank), nd = e.draw - f.wc - f.q;
  const main = l.slice(0, nd), rest = l.slice(nd);
  const wcScore = (id: number) => { const p = get(id), age = ageOf(p, w.W); return (p.nat === e.nat ? 40 : 0) + (age <= 20 ? 14 : 0) + (p.high < 60 ? 8 : 0) + p.pot * 0.25 - Math.log(p.rank) * 5 + rng.range(0, 10); };
  const wcs = rest.map((id) => [wcScore(id), id] as const).sort((a, b) => b[0] - a[0]).slice(0, f.wc).map((x) => x[1]);
  const nq = f.qsize; let qual = rest.filter((id) => !wcs.includes(id)); const alt = qual.slice(nq); qual = qual.slice(0, nq);
  // ITF: quem não tem ranking assina a lista no local; sempre há vaga para o usuário no quali
  let meStatus: FieldInfo['meStatus'];
  if (ids.includes(w.me)) {
    if (alt.includes(w.me) && isITF(e.cat)) { qual[qual.length - 1] = w.me; meStatus = 'qualy'; }
    else meStatus = main.includes(w.me) ? 'direct' : wcs.includes(w.me) ? 'wc' : qual.includes(w.me) ? 'qualy' : 'out';
  }
  if (l.length >= nd) w.cuts[e.id] = [get(main[main.length - 1]).rank, qual.length >= nq - 1 ? Math.max(...qual.filter((x) => x !== w.me).map((x) => get(x).rank)) : 9999];
  return { live: createKO(e.id, w.W, main, wcs, qual, rng), meStatus };
}

/** Aplica pontos, prêmios, títulos e calendário ocupado. */
export function closeEvent(w: World, l: Live, get: (i: number) => Player): ReturnType<typeof outcomes> {
  const e = EVENTS[l.ev], y = yearOf(l.W), res = outcomes(l), ent = entryWeek(l);
  for (const o of res) {
    const p = get(o.id); p.res.push([ent, e.id, o.pts, o.code, y, o.mand ? 1 : 0]);
    if (e.len > 1 && o.code <= 4) p.busy = l.W + e.len;
    if (o.code === 0) p.titles.push([y, e.id]);
  }
  const last = l.m!.r; const champ = last[last.length - 1][0], fin = last[last.length - 2].find((x) => x !== champ)!;
  (w.champs[y] ??= {})[e.id] = [champ, fin, l.m!.s[l.m!.s.length - 1][0]];
  w.lastWeek.push({ ev: e.id, champ, fin, score: l.m!.s[l.m!.s.length - 1][0] });
  return res;
}

export function finalists(w: World, cat: 'Finals' | 'NextGen'): Player[] {
  const y = yearOf(w.W); let c = w.players;
  if (cat === 'NextGen') c = c.filter((p) => Math.floor(p.born) >= y - 20);
  return c.filter((p) => p.inj <= 0).map((p) => [racePoints(p, y, w.W), p] as const).sort((a, b) => b[0] - a[0] || a[1].rank - b[1].rank).slice(0, 8).map((x) => x[1]);
}

/** Semana do mundo, exceto o torneio em que o usuário está (já fechado por fora). */
export function simWeek(w: World, rng: Rng, userLive: Live | null, entries?: Map<number, number[]>) {
  const m = mapOf(w), get = (i: number) => m.get(i)!; const ent = entries ?? buildEntries(w, rng); const mine = userLive?.ev;
  for (const [id, list] of ent) {
    if (id === mine) continue; if (list.length < 8) continue;
    const { live } = openEvent(w, EVENTS[id], list, get, rng);
    while (live.phase !== 'end') playRound(live, get, rng); closeEvent(w, live, get);
  }
  for (const e of BY_WEEK[wk(w.W)]) if ((e.cat === 'Finals' || e.cat === 'NextGen') && e.id !== mine) {
    const live = createRR(e.id, w.W, finalists(w, e.cat).map((p) => p.id), rng); while (live.phase !== 'end') playRound(live, get, rng); closeEvent(w, live, get);
  }
}

/** Avança para a próxima semana: recuperação, evolução, ranking, virada de ano. */
export function endWeek(w: World, rng: Rng) {
  for (const p of w.players) {
    if (p.id === w.me) continue;
    p.fat = Math.max(5, p.fat * 0.62 - 2); p.form = clamp(p.form * 0.9 + rng.norm(0, 0.75), -4, 4);
    if (p.inj > 0) p.inj--; else if (rng.chance(0.004 + p.fat * 0.00005)) p.inj = rng.int(1, 4) * rng.int(1, 5);
    if ((w.W + p.id) % 4 === 0) evolve(p, w.W, rng);
  }
  w.W++;
  if (wk(w.W) === 0) newYear(w, rng);
  const top = updateRanking(w.players, w.W);
  if (top[0].pts && w.no1[w.no1.length - 1]?.[1] !== top[0].id) w.no1.push([w.W, top[0].id]);
  w.players = top;
}

function newYear(w: World, rng: Rng) {
  const W = w.W, keep: Player[] = [];
  for (const p of w.players) {
    const age = ageOf(p, W); let q = 0;
    if (p.id !== w.me) {
      if (age >= 41) q = 1; else if (age >= 33) q = 0.1 + (age - 33) * 0.07 + (p.rank > 120 ? 0.25 : 0);
      else if (age >= 23 && p.rank > 500) q = clamp(0.05 + (age - 22) * 0.035 + (p.rank - 500) / 5200, 0, 0.75);
      else if (age >= 20 && p.rank > 1300) q = 0.14;
    }
    if (rng.chance(q)) { if (p.titles.length || p.high <= 200) w.names[p.id] = [p.first, p.last, p.nat]; } else keep.push(p);
  }
  const taken = new Set(keep.map((p) => p.first + p.last));
  while (keep.length < POP) { const p = makeJunior(w.nextId++, W, rng, (n) => taken.has(n)); p.rank = p.prev = keep.length + 1; p.high = 9999; taken.add(p.first + p.last); keep.push(p); }
  w.players = keep;
  // guarda só o necessário de campeões antigos
  const y = yearOf(W); for (const k of Object.keys(w.champs)) if (+k < y - 2) for (const ev of Object.keys(w.champs[+k])) if (!isTour(EVENTS[+ev].cat)) delete w.champs[+k][+ev];
}

/** Cria o mundo em dez/2026 e joga uma temporada prévia (2026) para que ranking, cortes e campeões sejam consistentes. */
export function createWorld(seed: number): World {
  const rng = new Rng(seed); const W0 = -52;
  const players = initialPopulation(W0 + 52, rng);
  const PT: [number, number][] = [[1, 10300], [2, 8000], [5, 4300], [10, 3200], [20, 2350], [50, 1050], [100, 610], [200, 300], [300, 185], [500, 85], [800, 32], [1200, 9], [1700, 1]];
  for (const p of players) {
    let v = 0; for (let i = 1; i < PT.length; i++) if (p.rank <= PT[i][0]) { const t = (Math.log(p.rank) - Math.log(PT[i - 1][0])) / (Math.log(PT[i][0]) - Math.log(PT[i - 1][0])); v = PT[i - 1][1] * (PT[i][1] / PT[i - 1][1]) ** t; break; }
    // resultados sintéticos, que expiram ao longo da temporada prévia
    const n = Math.min(17, Math.max(1, Math.floor(v / 2))); for (let i = 0; i < n && v >= 1; i++) p.res.push([W0 - Math.floor((i * 52) / n), 0, Math.round(v / n), 5, 2025, 0]);
    p.high = p.rank;
  }
  return { v: 1, seed: rng.s, W: W0, nextId: POP + 1, players: updateRanking(players, W0), me: -1, cuts: {}, champs: {}, names: {}, no1: [], lastWeek: [], user: null, live: null, ents: null, played: 0, lastLive: null };
}
export function warmupWeek(w: World) { const rng = new Rng(w.seed); w.lastWeek = []; simWeek(w, rng, null); endWeek(w, rng); w.seed = rng.s; }
