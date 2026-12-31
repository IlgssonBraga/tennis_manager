import { createWorld, warmupWeek, type World, finalists } from '../src/core/season';
import { ageOf, level } from '../src/core/population';
const t0 = Date.now(); const w: World = createWorld(+(process.argv[2] ?? 7)); console.log('criar', Date.now() - t0);
const rep = (tag: string) => {
  const P = w.players, at = (r: number) => P[r - 1]; const avg = (a: number, b: number, f: (p: any) => number) => (P.slice(a, b).reduce((s, p) => s + f(p), 0) / (b - a)).toFixed(1);
  const nat: Record<string, number> = {}; for (const p of P.slice(0, 100)) nat[p.nat] = (nat[p.nat] ?? 0) + 1;
  console.log(tag, 'pts', [1, 2, 5, 10, 20, 50, 100, 200, 300, 500, 1000, 1500].map((r) => at(r).pts).join(' '), '| nv', [[0, 5], [5, 20], [20, 100], [100, 300], [300, 1000], [1000, 2200]].map(([a, b]) => avg(a, b, level)).join(' '), '| idade100', avg(0, 100, (p) => ageOf(p, w.W)), 'idade tudo', avg(0, 2200, (p) => ageOf(p, w.W)), 'c/pts', P.filter((p) => p.pts > 0).length);
  console.log('  ', Object.entries(nat).sort((a, b) => b[1] - a[1]).slice(0, 12).map((x) => x.join('')).join(' '), '| top', P.slice(0, 6).map((p) => p.last + ' ' + p.pts).join(', '));
};
for (let y = 0; y <= +(process.argv[3] ?? 10); y++) { const t = Date.now(); for (let i = 0; i < 52; i++) { warmupWeek(w); if (w.W % 52 === 45) if (y % 5 === 1) console.log('NG', finalists(w, 'NextGen').map((p) => p.rank).join(' ')); } rep(`${2026 + y} ${((Date.now() - t) / 52).toFixed(0)}ms/sem`); }
const c = w.cuts, { EVENTS } = await import('../src/data/events'); const by: any = {}; for (const e of EVENTS) if (c[e.id]) (by[e.cat] ??= []).push(c[e.id]);
for (const k in by) { const med = (i: number) => by[k].map((x: any) => x[i]).sort((a: number, b: number) => a - b)[by[k].length >> 1]; console.log(k, by[k].length, 'corte', med(0), med(1)); }
console.log('save KB', (JSON.stringify(w).length / 1024).toFixed(0));
