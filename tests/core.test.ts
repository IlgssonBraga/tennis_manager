import { beforeAll, describe, expect, it } from 'vitest';
import { EVENTS, fmt, pointsOf } from '../src/data/events';
import { NATIONS } from '../src/data/nations';
import { forecast, startCareer } from '../src/core/career';
import { makeDraw, seedSlots } from '../src/core/draw';
import { alive, autoMatch, closeWeek, enter, meOf } from '../src/core/flow';
import { makePlayer, POP } from '../src/core/population';
import { countPoints } from '../src/core/ranking';
import { Rng } from '../src/core/rng';
import { F_BO3, F_NEXT, F_SLAM, Score } from '../src/core/rules';
import { createWorld, warmupWeek, type World } from '../src/core/season';
import { createKO, createRR, outcomes, playRound, standings } from '../src/core/tournament';
import type { Res } from '../src/core/types';
import { bounce, COURT, PHYS, solve, stepBall, type Ball } from '../src/match/physics';

const ev = (c: string, draw?: number) => EVENTS.find((e) => e.cat === c && (!draw || e.draw === draw))!;
const games = (s: Score, w: 0 | 1, n: number) => { for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) s.point(w); };

describe('calendário 2027', () => {
  it('tem o número oficial de eventos por categoria', () => { const n = (c: string) => EVENTS.filter((e) => e.cat === c).length; expect([n('GS'), n('1000'), n('500'), n('250'), n('Finals'), n('NextGen')]).toEqual([4, 9, 16, 29, 1, 1]); expect(EVENTS.filter((e) => e.cat.startsWith('CH')).length).toBe(263); expect(EVENTS.filter((e) => e.cat.startsWith('M')).length).toBe(630); expect(EVENTS.filter((e) => e.mand).length).toBe(12); });
  it('todo país existe', () => { for (const e of EVENTS) expect(NATIONS[e.nat], e.city).toBeTruthy(); });
});
describe('pontos (rulebook 2027, 9.03 G)', () => {
  it.each([['GS', 128, [2000, 1300, 800, 400, 200, 100, 50, 10], [30, 16, 8]], ['1000', 96, [1000, 650, 400, 200, 100, 50, 30, 10], [20, 10, 0]], ['1000', 56, [1000, 650, 400, 200, 100, 50, 10], [30, 16, 0]], ['500', 32, [500, 330, 200, 100, 50, 0], [25, 13, 0]], ['250', 28, [250, 165, 100, 50, 25, 0], [13, 7, 0]], ['250', 48, [250, 165, 100, 50, 25, 13, 0], [8, 4, 0]], ['CH125', 32, [125, 64, 35, 16, 8, 0], [5, 3, 0]], ['CH50', 32, [50, 25, 14, 8, 4, 0], [3, 1, 0]], ['M25', 32, [25, 14, 7, 3, 1, 0], [0, 0, 0]], ['M15', 32, [15, 8, 4, 2, 1, 0], [0, 0, 0]]] as const)('%s de %i', (c, d, m, q) => { const p = pointsOf(ev(c, d)); expect(p.m).toEqual(m); expect(p.q.slice(0, 3)).toEqual(q); });
});
describe('ranking', () => {
  const r = (W: number, e: number, p: number, mand = 0): Res => [W, e, p, 5, 2027, mand]; const m15 = ev('M15').id, m1000 = EVENTS.find((e) => e.cat === '1000' && e.mand)!.id, a500 = ev('500').id;
  it('conta os 18 melhores', () => expect(countPoints(Array.from({ length: 25 }, (_, i) => r(i, m15, i + 1)), -10, 60)).toBe(25 * 26 / 2 - 7 * 8 / 2));
  it('resultado sai após 52 semanas', () => { const x = [r(10, m15, 15)]; expect(countPoints(x, 61 - 52, 61)).toBe(15); expect(countPoints(x, 62 - 52, 62)).toBe(0); });
  it('obrigatório ruim ocupa vaga; Finals entra por fora', () => { const o = Array.from({ length: 18 }, () => r(5, m15, 10)); expect(countPoints([...o, r(6, m1000, 0, 1)], -10, 60)).toBe(170); expect(countPoints([...o, r(6, ev('Finals').id, 400)], -10, 60)).toBe(580); });
  it('500 posterior melhor substitui Masters', () => { const o = Array.from({ length: 17 }, () => r(5, a500, 100)); expect(countPoints([...o, r(6, m1000, 10, 1), r(9, a500, 50)], -10, 60)).toBe(1750); expect(countPoints([...o, r(6, m1000, 10, 1), r(4, a500, 50)], -10, 60)).toBe(1710); });
});
describe('chaves', () => {
  it.each([[32, 28, 8], [64, 48, 16], [64, 56, 16], [128, 96, 32], [128, 128, 32]])('vagas %i com %i jogadores', (slots, n, seeds) => { for (let s = 0; s < 20; s++) { const ids = Array.from({ length: n }, (_, i) => i), d = makeDraw(ids, slots, seeds, new Rng(s)); expect(d.filter((x) => x >= 0).sort((a, b) => a - b)).toEqual(ids); expect(d.filter((x) => x < 0).length).toBe(slots - n); for (let i = 0; i < slots; i += 2) expect(d[i] < 0 && d[i + 1] < 0).toBe(false); expect(Math.floor(d.indexOf(0) / (slots / 2))).not.toBe(Math.floor(d.indexOf(1) / (slots / 2))); expect(new Set([0, 1, 2, 3].map((x) => Math.floor(d.indexOf(x) / (slots / 4)))).size).toBe(4); for (let i = 0; i < slots - n; i++) expect(d[d.indexOf(i) ^ 1]).toBe(-1); } });
  it('cabeças em posições distintas', () => expect(new Set(seedSlots(128, 32, new Rng(1))).size).toBe(32));
});
describe('placar', () => {
  it('iguais, vantagem e quebra', () => { const s = new Score(F_BO3, 0); for (let i = 0; i < 3; i++) { s.point(0); s.point(1); } expect(s.labels()).toEqual(['40', '40']); s.point(1); expect(s.labels()).toEqual(['40', 'AD']); expect(s.key()).toBe('break'); expect(s.point(1)).toBe('game'); expect(s.brk[1]).toBe(1); });
  it('tie-break em 6-6 até 7, com troca de saque', () => { const s = new Score(F_BO3, 0); for (let i = 0; i < 6; i++) { games(s, 0, 1); games(s, 1, 1); } expect(s.tb).toBe(true); const srv = [s.server]; for (let i = 0; i < 6; i++) { s.point(0); srv.push(s.server); } expect(srv).toEqual([0, 1, 1, 0, 0, 1, 1]); s.point(0); expect(s.text()).toBe('7-6(0)'); expect(s.server).toBe(1); });
  it('Slam: melhor de 5, tie-break final até 10', () => { const s = new Score(F_SLAM, 0); games(s, 0, 12); games(s, 1, 12); for (let i = 0; i < 6; i++) { games(s, 0, 1); games(s, 1, 1); } for (let i = 0; i < 9; i++) s.point(0); expect(s.winner).toBe(-1); expect(s.key()).toBe('match'); s.point(0); expect(s.winner).toBe(0); });
  it('Next Gen: 4 games, sem vantagem, tie-break em 3-3', () => { const s = new Score(F_NEXT, 0); for (let i = 0; i < 3; i++) { s.point(0); s.point(1); } expect(s.point(1)).toBe('game'); games(s, 0, 3); games(s, 1, 2); expect(s.tb).toBe(true); });
});
describe('torneios', () => {
  const rng = new Rng(4), P = new Map(Array.from({ length: 300 }, (_, i) => [i, makePlayer(i, i + 1, 25, 70, 70, 0, rng)])); const get = (i: number) => P.get(i)!;
  it('Slam completo distribui pontos certos', () => { const e = ev('GS'), f = fmt(e), ids = [...P.keys()], l = createKO(e.id, 0, ids.slice(0, 104), ids.slice(104, 112), ids.slice(112, 240), rng); while (l.phase !== 'end') playRound(l, get, rng); const o = outcomes(l); expect(o.length).toBe(104 + 8 + f.qsize); const main = o.filter((x) => x.code <= 7 && x.mand); expect(main.length).toBe(128); expect([0, 1, 2, 3, 4, 5, 6, 7].map((c) => main.filter((x) => x.code === c).length)).toEqual([1, 1, 2, 4, 8, 16, 32, 64]); const ch = o.find((x) => x.code === 0)!; expect([2000, 2030]).toContain(ch.pts); for (const x of main.filter((y) => y.code === 7)) expect(x.pts).toBe(l.wcs.includes(x.id) ? 0 : ids.indexOf(x.id) < 104 ? 10 : 40); });
  it('Finals: grupos, semi e final', () => { const l = createRR(ev('Finals').id, 45, [0, 1, 2, 3, 4, 5, 6, 7], rng); while (l.phase !== 'end') playRound(l, get, rng); expect(l.rr!.length).toBe(12); expect(standings(l, 0).reduce((a, b) => a + b.w, 0)).toBe(6); const o = outcomes(l), c = o.find((x) => x.code === 0)!; expect(c.pts).toBe(l.rr!.filter((x) => x.w === c.id).length * 200 + 900); });
  it('Next Gen não dá pontos', () => { const l = createRR(ev('NextGen').id, 49, [0, 1, 2, 3, 4, 5, 6, 7], rng); while (l.phase !== 'end') playRound(l, get, rng); expect(outcomes(l).every((x) => x.pts === 0)).toBe(true); });
});
describe('física', () => {
  it('solver cai no alvo', () => { for (const sp of [-0.7, 0, 0.8]) { const b: Ball = { x: 2, y: -12, z: 1, vx: 0, vy: 0, vz: 0, spin: sp, cx: 0 }; const v = solve(b, -3, 9, 30, sp, 0.4); Object.assign(b, v); while (b.z > 0) stepBall(b, 1 / 240); expect(b.x).toBeCloseTo(-3, 0); expect(Math.abs(b.y - 9)).toBeLessThan(0.3); } });
  it('saibro quica mais alto e freia mais; grama o contrário', () => { const f = (s: 'C' | 'H' | 'G') => { const b: Ball = { x: 0, y: 9, z: 0, vx: 0, vy: 22, vz: -8, spin: 0.8, cx: 0 }; bounce(b, PHYS[s], 0, () => 0.5); return b; }; expect(f('C').vz).toBeGreaterThan(f('H').vz); expect(f('H').vz).toBeGreaterThan(f('G').vz); expect(f('C').vy).toBeLessThan(f('H').vy); expect(f('H').vy).toBeLessThan(f('G').vy); expect(COURT.L).toBe(11.885); });
});
describe('mundo e carreira', () => {
  let w: World; beforeAll(() => { w = createWorld(21); for (let i = 0; i < 52; i++) warmupWeek(w); startCareer(w, { first: 'A', last: 'B', nat: 'BRA', hand: 'D', bh: 2, h: 185, style: 'A', look: 'M', face: 1, faceOpt: {}, extra: [], talent: 'promessa' }); }, 60000);
  it('ranking plausível', () => { expect(w.players.length).toBe(POP); const p = (r: number) => w.players[r - 1].pts; expect(p(1)).toBeGreaterThan(6000); expect(p(1)).toBeLessThan(13500); expect(p(100)).toBeGreaterThan(400); expect(p(100)).toBeLessThan(750); expect(new Set(w.players.map((x) => x.id)).size).toBe(POP); });
  it('começa sem pontos aos 18 e entra num quali de M15', () => { const m = meOf(w); expect(m.pts).toBe(0); const e = EVENTS.find((x) => x.w === 0 && x.cat === 'M15')!; expect(enter(w, e.id)).not.toBe('out'); expect(w.live!.q!.r[0]).toContain(w.me); let g = 0; while (alive(w) && g++ < 12) autoMatch(w); const r = closeWeek(w, 'train'); expect(r.outcome).toBeTruthy(); expect(w.W).toBe(1); expect(w.live).toBeNull(); });
  it('save ida e volta continua idêntico', () => { const c: World = JSON.parse(JSON.stringify(w)); for (let i = 0; i < 6; i++) { closeWeek(w, 'train'); closeWeek(c, 'train'); } expect(JSON.stringify(c)).toBe(JSON.stringify(w)); });
  it('temporada inteira: população estável, Finals e Next Gen com campeões', () => { while (w.W < 53) closeWeek(w, 'rest'); expect(w.players.length).toBe(POP); expect(w.champs[2027][ev('Finals').id]).toBeTruthy(); expect(w.champs[2027][ev('NextGen').id]).toBeTruthy(); expect(meOf(w)).toBeTruthy(); }, 60000);
  it('classificado entra nas Finals e joga os grupos; fora do top 8, não', () => { const f = ev('Finals'), c: World = JSON.parse(JSON.stringify(w)); while (c.W % 52 !== f.w) closeWeek(c, 'rest'); expect(forecast(c, meOf(c), f)).toBe('fora'); expect(enter(c, f.id)).toBe('out'); const g = EVENTS.filter((e) => e.cat === 'GS'); for (const e of g) meOf(c).res.push([c.W - 10, e.id, 2000, 0, 2028, 1]); expect(forecast(c, meOf(c), f)).toBe('direto'); expect(enter(c, f.id)).toBe('direct'); let n = 0; while (alive(c) && n < 9) { autoMatch(c); n++; } expect(n).toBeGreaterThanOrEqual(3); expect(c.live!.phase).toBe('end'); }, 60000);
});
