import { A, LEVEL_W, type Player, type Style, SURFS, type Surf } from './types';
import { clamp, type Rng } from './rng';
import { NATIONS } from '../data/nations';
import { NAME_POOLS } from '../data/names';
import { PARODY } from '../data/parody';
import { NATION_WEIGHTS } from '../data/calendarData';

export const POP = 2200;
/** nível médio por posição do ranking (curva íngreme no topo) */
const CURVE: [number, number][] = [[1, 93], [5, 90], [10, 87.5], [20, 84], [50, 79], [100, 75], [200, 69], [300, 65], [500, 59.5], [1000, 50], [1600, 43], [2200, 37]];
export function levelAt(rank: number): number {
  for (let i = 1; i < CURVE.length; i++) if (rank <= CURVE[i][0]) {
    const [r0, l0] = CURVE[i - 1], [r1, l1] = CURVE[i]; const t = (Math.log(rank) - Math.log(r0)) / (Math.log(r1) - Math.log(r0)); return l0 + (l1 - l0) * t;
  }
  return 36;
}
export const level = (p: { a: number[] }) => { let s = 0; for (let i = 0; i < 14; i++) s += p.a[i] * LEVEL_W[i]; return s; };
export const surfLevel = (p: Player, s: Surf) => level(p) + (p.aff[SURFS.indexOf(s)] - 65) * 0.13;

const parseW = (s: string) => s.split(' ').map((x) => [x.slice(0, 3), +x.slice(3) * (x.startsWith('MON') ? 0.25 : 1)] as [string, number]).filter(([c]) => NATIONS[c]?.pool);
const WT = { tour: parseW(NATION_WEIGHTS.tour), ch: parseW(NATION_WEIGHTS.ch), itf: parseW(NATION_WEIGHTS.itf) };
/** nacionalidade conforme a faixa de ranking */
export function nationFor(rank: number, rng: Rng): string {
  const mix = rank <= 100 ? [1, 0, 0] : rank <= 200 ? [0.45, 0.55, 0] : rank <= 300 ? [0.15, 0.7, 0.15] : rank <= 500 ? [0, 0.5, 0.5] : [0, 0.12, 0.88];
  const t = rng.next(); return rng.weighted(t < mix[0] ? WT.tour : t < mix[0] + mix[1] ? WT.ch : WT.itf);
}

//                              SP  SA  RT  FH  BH  SL  VO  TO SPD STA STR FOC NRV TAC
const STYLE_BIAS: Record<Style, number[]> = {
  A: [2, -1, -1, 7, 2, -5, -6, -4, 0, -1, 5, -4, 0, -2],
  D: [-8, -2, 6, -3, 3, 2, -6, 2, 8, 9, -5, 5, 1, 4],
  S: [10, 7, -8, 3, -4, -1, 2, -5, -7, -4, 6, -2, 3, -2],
  T: [0, 1, 1, 1, 1, 2, 1, 4, 1, 0, -2, 0, 0, 3],
  V: [5, 5, -4, -4, -5, 9, 15, 8, -1, -4, 0, -2, 2, 4],
};
const STYLES: [Style, number][] = [['A', 40], ['D', 20], ['S', 17], ['T', 19], ['V', 4]];

export function makeAttrs(lv: number, style: Style, h: number, rng: Rng): number[] {
  const b = STYLE_BIAS[style];
  let a = b.map((v, i) => lv + v + rng.norm(0, 3.4) + (i === A.SP ? (h - 186) * 0.32 : i === A.SPD ? (186 - h) * 0.22 : 0));
  for (let k = 0; k < 3; k++) { const d = lv - level({ a }); a = a.map((v) => clamp(v + d, 12, 99)); }
  return a.map((v) => +v.toFixed(1));
}
export function shiftAttrs(p: Player, d: number) { for (let i = 0; i < 14; i++) p.a[i] = clamp(p.a[i] + d, 10, 99); }

function makeAff(nat: string, style: Style, rng: Rng, fav = ''): number[] {
  const clay = 'ARG ESP CHI BRA ITA PAR PER BOL URU COL ECU ROU SRB'.includes(nat) ? 9 : 'AUS USA JPN CHN KOR CAN GBR'.includes(nat) ? -7 : 0;
  const grass = 'GBR AUS'.includes(nat) ? 8 : clay > 0 ? -6 : 0;
  const s: Record<Style, number[]> = { A: [2, 2, -2, 2], D: [0, 6, -4, -3], S: [2, -7, 7, 6], T: [0, 0, 0, 0], V: [0, -9, 12, 4] };
  const base = [clay < 0 ? 4 : 0, clay, grass, clay > 0 ? -5 : 2];
  return SURFS.map((x, i) => Math.round(clamp(62 + base[i] + s[style][i] + rng.norm(0, 7) + (fav.includes(x) ? 13 - fav.indexOf(x) * 3 : 0), 30, 98)));
}

export function makePlayer(id: number, rank: number, age: number, lv: number, pot: number, W: number, rng: Rng, o: Partial<Player> & { fav?: string } = {}): Player {
  const nat = o.nat ?? nationFor(rank, rng), [fs, ls] = NAME_POOLS[NATIONS[nat].pool];
  const style = o.style ?? rng.weighted(STYLES), h = o.h ?? Math.round(clamp(rng.norm(style === 'S' ? 194 : style === 'D' ? 181 : 186, 5.5), 168, 211));
  const { fav, ...rest } = o;
  return {
    id, first: rng.pick(fs), last: rng.pick(ls), nat, born: +(2027 + W / 52 - age - rng.next() * 0.99).toFixed(2), h, hand: rng.chance(0.13) ? 'C' : 'D', bh: rng.chance(0.1) ? 1 : 2, style,
    a: makeAttrs(lv, style, h, rng), aff: makeAff(nat, style, rng, fav), pot, peak: rng.range(22.5, 26.5), form: rng.norm(0, 1.2), fat: 10, inj: 0,
    res: [], rank, pts: 0, high: rank, prev: rank, face: Math.floor(rng.next() * 2 ** 31), look: rng.weighted(NATIONS[nat].look), titles: [], busy: -999, w: 0, l: 0, ...rest,
  };
}
export const ageOf = (p: { born: number }, W: number) => Math.floor(2027 + W / 52 - p.born);

export function initialPopulation(W: number, rng: Rng): Player[] {
  const out: Player[] = [], used = new Set<string>(); const fixed = new Map<number, string[]>();
  PARODY.forEach((r, i) => fixed.set(i < 51 ? i + 1 : 66 + Math.round((i - 51) * 6.5), r));
  for (let rank = 1; rank <= POP; rank++) {
    const f = fixed.get(rank); let p: Player;
    if (f) {
      const [name, nat, age, h, style, fav, up, hb] = f, sp = name.lastIndexOf(' ') > 0 && name.split(' ').length > 2 ? name.indexOf(' ') : name.lastIndexOf(' ');
      const lv = levelAt(rank);
      p = makePlayer(rank, rank, +age, lv, Math.min(97, lv + +up), W, rng, { nat, h: +h, style: style as Style, fav, hand: hb[0] as 'D' | 'C', bh: +hb[1] as 1 | 2, first: name.slice(0, sp), last: name.slice(sp + 1) });
      p.born = +(2027 - +age + rng.range(0.02, 0.98)).toFixed(2);
    } else {
      const age = Math.round(clamp(rng.norm(rank < 150 ? 26.5 : rank < 600 ? 25 : 23, rank < 600 ? 3.8 : 3.6), rank < 300 ? 19 : 17, 37));
      const lv = levelAt(rank) + rng.norm(0, 1.2);
      p = makePlayer(rank, rank, age, lv, clamp(lv + Math.max(0, 24 - age) * rng.range(0.3, 2.6), 20, 95), W, rng);
      while (used.has(p.first + p.last)) { const [fs, ls] = NAME_POOLS[NATIONS[p.nat].pool]; p.first = rng.pick(fs); p.last = rng.pick(ls); if (rng.chance(0.2)) p.last += ' ' + rng.pick(ls); }
    }
    used.add(p.first + p.last); out.push(p);
  }
  return out;
}

/** Potencial de um juvenil: quase todos param no nível Futures; poucos chegam ao topo. */
export function juniorPotential(rng: Rng): number { return clamp(levelAt(Math.max(1, Math.pow(rng.next(), 0.92) * 1750)) + rng.norm(1, 2.5), 30, 97); }
export function makeJunior(id: number, W: number, rng: Rng, taken: (n: string) => boolean): Player {
  const pot = juniorPotential(rng), age = rng.pick([17, 17, 18, 18, 19]);
  const lv = clamp(pot - rng.range(12, 24) + (pot > 80 ? 4 : 0), 26, 72);
  const approx = pot > 78 ? 80 : pot > 70 ? 180 : pot > 60 ? 420 : 1200;
  let p = makePlayer(id, POP, age, lv, pot, W, rng, { nat: nationFor(approx, rng) });
  for (let i = 0; i < 8 && taken(p.first + p.last); i++) { const [fs, ls] = NAME_POOLS[NATIONS[p.nat].pool]; p.first = rng.pick(fs); p.last = i > 4 ? `${rng.pick(ls)} ${rng.pick(ls)}` : rng.pick(ls); }
  return p;
}

/** evolução de 4 semanas */
export function evolve(p: Player, W: number, rng: Rng) {
  const age = 2027 + W / 52 - p.born, lv = level(p);
  let d = 0;
  if (age < p.peak + 2) d = Math.max(0, p.pot - lv) * (0.3 / 13) * rng.range(0.4, 1.6);
  else if (age > 30) d = -(0.35 + (age - 30) * 0.32) / 13 * rng.range(0.4, 1.6);
  d += rng.norm(0, 0.12);
  shiftAttrs(p, d);
  if (age > 28) { p.a[A.SPD] -= 0.05; p.a[A.TAC] = Math.min(99, p.a[A.TAC] + 0.03); }
}
