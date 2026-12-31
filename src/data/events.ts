import { type Cat, type Ev, roundName, type Surf } from '../core/types';
import { CALENDAR_RAW } from './calendarData';

export const EVENTS: Ev[] = CALENDAR_RAW.split('\n').map((l, id) => {
  const [w, len, cat, surf, draw, city, nat] = l.split('|');
  // velocidade própria de cada quadra dura/indoor (±), estável por cidade
  let h = 0; for (const c of city) h = (h * 31 + c.charCodeAt(0)) % 997;
  return { id, w: +w, len: +len, cat: cat as Cat, surf: surf as Surf, draw: +draw, city, nat, speed: ((h % 21) - 10) / 100,
    mand: cat === 'GS' || (cat === '1000' && city !== 'Monte Carlo') };
});
(globalThis as any).__EV = EVENTS;
export const BY_WEEK: Ev[][] = Array.from({ length: 52 }, (_, w) => EVENTS.filter((e) => e.w === w));
export const CAT_NAME: Record<Cat, string> = { GS: 'Grand Slam', '1000': 'Masters 1000', '500': 'ATP 500', '250': 'ATP 250', CH175: 'Challenger 175', CH125: 'Challenger 125', CH100: 'Challenger 100', CH75: 'Challenger 75', CH50: 'Challenger 50', M25: 'M25', M15: 'M15', Finals: 'ATP Finals', NextGen: 'Next Gen Finals' };
export const CAT_ORDER: Cat[] = ['GS', 'Finals', '1000', '500', '250', 'NextGen', 'CH175', 'CH125', 'CH100', 'CH75', 'CH50', 'M25', 'M15'];
export const isTour = (c: Cat) => c === 'GS' || c === '1000' || c === '500' || c === '250' || c === 'Finals' || c === 'NextGen';
export const isITF = (c: Cat) => c === 'M15' || c === 'M25';

/** Pontos por rodada (campeão → 1ª rodada). ATP Rulebook 2027, cap. 9, tabela 9.03 G.5. q = [classificado, última rodada, 2ª, 1ª] */
interface Pts { m: number[]; q: number[] }
const P: Record<string, Pts> = {
  GS: { m: [2000, 1300, 800, 400, 200, 100, 50, 10], q: [30, 16, 8, 0] },
  '1000-96': { m: [1000, 650, 400, 200, 100, 50, 30, 10], q: [20, 10, 0, 0] },
  '1000-56': { m: [1000, 650, 400, 200, 100, 50, 10], q: [30, 16, 0, 0] },
  '500': { m: [500, 330, 200, 100, 50, 0], q: [25, 13, 0, 0] },
  '250-48': { m: [250, 165, 100, 50, 25, 13, 0], q: [8, 4, 0, 0] },
  '250': { m: [250, 165, 100, 50, 25, 0], q: [13, 7, 0, 0] },
  CH175: { m: [175, 90, 50, 25, 13, 0], q: [6, 3, 0, 0] },
  CH125: { m: [125, 64, 35, 16, 8, 0], q: [5, 3, 0, 0] },
  CH100: { m: [100, 50, 25, 14, 7, 0], q: [4, 2, 0, 0] },
  CH75: { m: [75, 44, 22, 12, 6, 0], q: [4, 2, 0, 0] },
  CH50: { m: [50, 25, 14, 8, 4, 0], q: [3, 1, 0, 0] },
  M25: { m: [25, 14, 7, 3, 1, 0], q: [0, 0, 0, 0] },
  M15: { m: [15, 8, 4, 2, 1, 0], q: [0, 0, 0, 0] },
};
export const pointsOf = (e: Ev): Pts => P[`${e.cat}-${e.draw}`] ?? P[e.cat] ?? { m: [], q: [0, 0, 0, 0] };
export const RR_POINTS = { win: 200, sf: 400, f: 500 };

/** Premiação em US$ por rodada, aproximada a partir dos valores de 2026. q = [última rodada, 2ª, 1ª] */
const M: Record<string, Pts> = {
  GS: { m: [3600000, 1850000, 960000, 530000, 310000, 190000, 128000, 86000], q: [48000, 32000, 22000] },
  '1000-96': { m: [1150000, 612000, 340000, 193000, 105000, 61000, 36000, 24000], q: [14000, 7300] },
  '1000-56': { m: [1080000, 590000, 322000, 176000, 94000, 50000, 28000], q: [13800, 7200] },
  '500': { m: [480000, 258000, 137000, 70000, 37000, 20000], q: [10500, 5900] },
  '250-48': { m: [119000, 70000, 41000, 24000, 13900, 8400, 5100], q: [4200, 2300] },
  '250': { m: [112000, 65000, 38500, 22300, 12900, 7900], q: [3800, 2100] },
  CH175: { m: [42000, 24500, 14500, 8400, 4900, 3000], q: [1500, 950] },
  CH125: { m: [28500, 16800, 9900, 5800, 3400, 2100], q: [1100, 680] },
  CH100: { m: [22700, 13300, 7900, 4600, 2700, 1650], q: [850, 520] },
  CH75: { m: [15200, 8900, 5300, 3100, 1800, 1100], q: [560, 350] },
  CH50: { m: [9000, 5300, 3150, 1850, 1080, 660], q: [340, 210] },
  M25: { m: [4320, 2540, 1505, 875, 515, 312], q: [0, 0] },
  M15: { m: [2160, 1272, 752, 438, 258, 156], q: [0, 0] },
};
export const prizeOf = (e: Ev): Pts => M[`${e.cat}-${e.draw}`] ?? M[e.cat] ?? { m: [], q: [] };
export const FINALS_PRIZE = { app: 330000, win: 400000, sf: 1150000, f: 2300000 };
export const NEXTGEN_PRIZE = { app: 155000, win: 37000, sf: 120000, f: 160000 };

/** cidade sem o número da série (Manacor 2 vira Manacor) */
export const cityOf = (e: Ev) => e.city.replace(/ \d+$/, '');
export const roundOf = (e: Ev, code: number) => roundName(code, fmt(e).qr);
/** Estrutura: vagas diretas, wild cards, classificados, tamanho e rodadas do qualifying, cabeças */
export interface Fmt { wc: number; q: number; qsize: number; qr: number; seeds: number; slots: number }
export function fmt(e: Ev): Fmt {
  if (e.cat === 'GS') return { wc: 8, q: 16, qsize: 128, qr: 3, seeds: 32, slots: 128 };
  if (e.cat === '1000') return e.draw === 96 ? { wc: 5, q: 12, qsize: 48, qr: 2, seeds: 32, slots: 128 } : { wc: 4, q: 7, qsize: 28, qr: 2, seeds: 16, slots: 64 };
  if (e.draw === 48) return { wc: 4, q: 4, qsize: 16, qr: 2, seeds: 16, slots: 64 };
  if (e.cat === '500' || e.cat === '250') return { wc: 3, q: 4, qsize: 16, qr: 2, seeds: 8, slots: 32 };
  if (isITF(e.cat)) return { wc: 4, q: 8, qsize: 32, qr: 2, seeds: 8, slots: 32 };
  return { wc: 3, q: 6, qsize: 24, qr: 2, seeds: 8, slots: 32 };
}
