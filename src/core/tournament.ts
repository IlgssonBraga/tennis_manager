import { EVENTS, FINALS_PRIZE, fmt, isITF, NEXTGEN_PRIZE, pointsOf, prizeOf, RR_POINTS } from '../data/events';
import { makeDraw, makeQualy } from './draw';
import { flipScore, quickMatch, rate, type Rating } from './matchSim';
import { F_BO3, F_NEXT, F_SLAM, type Format } from './rules';
import type { Rng } from './rng';
import type { Player } from './types';

/** Fase eliminatória: r[0] = vagas, r[k] = vencedores da rodada k. s[k][i] = placar (vencedor primeiro). */
export interface Bracket { r: number[][]; s: string[][] }
export interface Live {
  ev: number; W: number; kind: 'ko' | 'rr';
  phase: 'q' | 'm' | 'rr' | 'end';
  q: Bracket | null; m: Bracket | null; direct: number[]; seeds: number[]; wcs: number[]; lucky: number[];
  groups?: number[][]; rr?: { a: number; b: number; w: number; s: string; d: number }[]; rrDay?: number;
  pending: { opp: number; idx: number; code: number; label?: string } | null; // partida do usuário a decidir
}
export type Get = (id: number) => Player;

export function createKO(ev: number, W: number, main: number[], wcs: number[], qual: number[], rng: Rng): Live {
  const e = EVENTS[ev], f = fmt(e);
  const live: Live = { ev, W, kind: 'ko', phase: 'q', q: null, m: null, direct: [...main, ...wcs], seeds: [], wcs, lucky: [], pending: null };
  if (qual.length) live.q = { r: [makeQualy(qual, f.q, f.qr, rng)], s: [] };
  return live;
}
export function createRR(ev: number, W: number, eight: number[], rng: Rng): Live {
  const g: number[][] = [[], []];
  for (let i = 0; i < 4; i++) { const pair = [eight[i * 2], eight[i * 2 + 1]]; const o = i === 0 ? 0 : rng.int(0, 1); g[0].push(pair[o]); g[1].push(pair[1 - o]); }
  return { ev, W, kind: 'rr', phase: 'rr', q: null, m: null, direct: eight, seeds: eight, wcs: [], lucky: [], groups: g, rr: [], rrDay: 0, pending: null };
}
export function formatOf(l: Live): Format {
  const c = EVENTS[l.ev].cat; return c === 'NextGen' ? F_NEXT : c === 'GS' && l.phase === 'm' ? F_SLAM : F_BO3;
}
const DAYS = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
export function standings(l: Live, g: number) {
  return l.groups![g].map((id) => {
    const ms = l.rr!.filter((x) => x.a === id || x.b === id); let w = 0, sets = 0, games = 0;
    for (const m of ms) { if (m.w === id) w++; for (const st of m.s.split(' ')) { const [x, y] = st.replace(/\(.*\)/, '').split('-').map(Number); const d = m.w === id ? 1 : -1; sets += Math.sign(x - y) * d; games += (x - y) * d; } }
    return { id, w, l: ms.length - w, sets, games };
  }).sort((a, b) => b.w - a.w || b.sets - a.sets || b.games - a.games);
}

/**
 * Joga a próxima rodada inteira. Se `me` está nela, para antes com `pending`;
 * chame de novo com `mine` (resultado do usuário) para fechar a rodada.
 */
export function playRound(l: Live, get: Get, rng: Rng, me = -1, mine?: { won: boolean; score: string }): void {
  const e = EVENTS[l.ev];
  if (l.phase === 'end') return;
  const cache = new Map<number, Rating>();
  const R = (id: number) => { let r = cache.get(id); if (!r) cache.set(id, (r = rate(get(id), e.surf))); return r; };
  const duel = (a: number, b: number): [number, string] => {
    if (a === me || b === me) { const other = a === me ? b : a; return [mine!.won ? me : other, mine!.score]; }
    const x = quickMatch(R(a), R(b), e.surf, e.speed, formatOf(l), rng); const w = x.w === 0 ? a : b;
    const A = get(a), B = get(b), t = x.games * (e.surf === 'C' ? 0.42 : 0.36); A.fat = Math.min(95, A.fat + t * (1.3 - A.a[9] / 200)); B.fat = Math.min(95, B.fat + t * (1.3 - B.a[9] / 200));
    if (w === a) { A.w++; B.l++; } else { B.w++; A.l++; }
    return [w, x.w === 0 ? x.score : flipScore(x.score)];
  };
  if (l.kind === 'rr' && l.phase === 'rr') {
    const day = DAYS[l.rrDay!], ms = l.groups!.flatMap((g) => day.map(([i, j]) => [g[i], g[j]]));
    const my = ms.find((m) => m.includes(me));
    if (my && !mine) { l.pending = { opp: my[0] === me ? my[1] : my[0], idx: 0, code: 12, label: `Grupos, dia ${l.rrDay! + 1}` }; return; }
    for (const [a, b] of ms) { const [w, s] = duel(a, b); l.rr!.push({ a, b, w, s, d: l.rrDay! }); }
    l.pending = null; l.rrDay!++;
    if (l.rrDay === 3) { const A = standings(l, 0), B = standings(l, 1); l.m = { r: [[A[0].id, B[1].id, B[0].id, A[1].id]], s: [] }; l.phase = 'm'; }
    return;
  }
  if (l.phase === 'q' && !l.q) { startMain(l, get, rng); return; }
  const b = l.phase === 'q' ? l.q! : l.m!, cur = b.r[b.r.length - 1];
  const i = me >= 0 ? cur.indexOf(me) : -1;
  if (i >= 0 && !mine && cur[i ^ 1] >= 0) {
    const left = l.phase === 'q' ? fmt(e).qr - (b.r.length - 1) : Math.log2(cur.length);
    l.pending = { opp: cur[i ^ 1], idx: i, code: l.phase === 'q' ? 7 + left : left }; return;
  }
  const nx: number[] = [], sc: string[] = [];
  for (let k = 0; k < cur.length; k += 2) {
    const x = cur[k], y = cur[k + 1];
    if (x < 0 || y < 0) { nx.push(x < 0 ? y : x); sc.push(''); continue; }
    const [w, s] = duel(x, y); nx.push(w); sc.push(s);
  }
  b.r.push(nx); b.s.push(sc); l.pending = null;
  if (l.phase === 'q' && b.r.length > fmt(e).qr) startMain(l, get, rng);
  else if (l.phase === 'm' && nx.length === 1) l.phase = 'end';
}
function startMain(l: Live, get: Get, rng: Rng) {
  const e = EVENTS[l.ev], f = fmt(e); const qs = l.q ? l.q.r[l.q.r.length - 1].filter((x) => x >= 0) : [];
  let ent = [...l.direct, ...qs];
  // vagas que sobraram: lucky losers da última rodada do quali, pelo ranking
  if (ent.length < e.draw && l.q) {
    const last = l.q.r[l.q.r.length - 2].filter((x) => x >= 0 && !qs.includes(x)).sort((a, b) => get(a).rank - get(b).rank);
    l.lucky = last.slice(0, e.draw - ent.length); ent = ent.concat(l.lucky);
  }
  ent = ent.slice(0, e.draw).sort((a, b) => get(a).rank - get(b).rank);
  l.seeds = ent.slice(0, f.seeds); l.m = { r: [makeDraw(ent, f.slots, f.seeds, rng)], s: [] }; l.phase = 'm';
}

export interface Outcome { id: number; pts: number; money: number; code: number; mand: boolean }
/** Pontos e prêmios finais de todos, conforme rulebook. */
export function outcomes(l: Live): Outcome[] {
  const e = EVENTS[l.ev], out = new Map<number, Outcome>();
  if (l.kind === 'rr') {
    const nx = e.cat === 'NextGen', pr = nx ? NEXTGEN_PRIZE : FINALS_PRIZE;
    for (const id of l.direct) {
      const w = l.rr!.filter((x) => x.w === id).length; let pts = w * RR_POINTS.win, money = pr.app + w * pr.win, code = 12;
      if (l.m!.r[0].includes(id)) code = 2;
      if (l.m!.r[1]?.includes(id)) { code = 1; pts += RR_POINTS.sf; money += pr.sf; }
      if (l.m!.r[2]?.includes(id)) { code = 0; pts += RR_POINTS.f; money += pr.f; }
      out.set(id, { id, pts: nx ? 0 : pts, money, code, mand: false });
    }
    return [...out.values()];
  }
  const P = pointsOf(e), M = prizeOf(e), f = fmt(e);
  if (l.q) {
    const r = l.q.r;
    for (const id of r[0]) if (id >= 0) {
      let k = 0; while (k + 1 < r.length && r[k + 1].includes(id)) k++;
      const left = f.qr - k; // 0 = furou o quali
      out.set(id, { id, pts: P.q[left], money: left > 0 ? M.q[left - 1] ?? 0 : 0, code: 7 + left, mand: false });
    }
  }
  const r = l.m!.r, n = Math.log2(f.slots), wc = new Set(l.wcs);
  for (const id of r[0]) if (id >= 0) {
    let k = 0; while (k + 1 < r.length && r[k + 1].includes(id)) k++;
    const code = n - k, firstPlayed = r[0][r[0].indexOf(id) ^ 1] < 0 ? 1 : 0;
    const eff = k === firstPlayed ? n : code; // bye e derrota = pontos de 1ª rodada
    let pts = P.m[eff] ?? 0; if (k === firstPlayed && wc.has(id) && (e.cat === 'GS' || e.cat === '1000')) pts = 0;
    const prev = out.get(id);
    out.set(id, { id, pts: pts + (prev && prev.code === 7 ? prev.pts : 0), money: M.m[code] ?? 0, code, mand: e.mand });
  }
  return [...out.values()];
}
/** semanas até entrar no ranking: ITF entra na 2ª segunda-feira após o torneio */
export const entryWeek = (l: Live) => l.W + EVENTS[l.ev].len + (isITF(EVENTS[l.ev].cat) ? 1 : 0);
