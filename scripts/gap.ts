// Quanto o ranking pesa (melhor de 3, média dos 4 pisos): npx tsx scripts/gap.ts
import { Rng } from '../src/core/rng';
import { F_BO3 } from '../src/core/rules';
import { quickMatch, rate } from '../src/core/matchSim';
import { createWorld, warmupWeek } from '../src/core/season';
import type { Surf } from '../src/core/types';
const w = createWorld(7), rng = new Rng(3); for (let i = 0; i < 52; i++) warmupWeek(w);
const by = [...w.players].sort((a, b) => a.rank - b.rank), pick = (a: number, b: number) => by[a - 1 + Math.floor(rng.next() * (b - a + 1))];
const test = (n: string, a: [number, number], b: [number, number]) => { let win = 0, N = 0; for (const s of ['H', 'C', 'G', 'I'] as Surf[]) for (let i = 0; i < 4000; i++) { const x = pick(...a), y = pick(...b); if (x === y) continue; N++; if (quickMatch(rate(x, s), rate(y, s), s, 0, F_BO3, rng).w === 0) win++; } console.log(n, (100 * win / N).toFixed(1) + '%'); };
test('top 10 x 11-100', [1, 10], [11, 100]); test('top 10 x 90-110', [1, 10], [90, 110]); test('top 100 x 200-300', [1, 100], [200, 300]); test('200-300 x 800-1000', [200, 300], [800, 1000]);
