import { Engine, TICK } from '../src/match/engine';
import { Rng } from '../src/core/rng'; import { makePlayer } from '../src/core/population'; import { pServe, rate } from '../src/core/matchSim';
import type { Surf, Style } from '../src/core/types';
const N = +(process.argv[2] ?? 1500);
function run(la: number, lb: number, surf: Surf, sa: Style = 'T', sb: Style = 'T') {
  const r = new Rng(11); let won = 0, aces = 0, df = 0, ue = 0, wn = 0, sh = 0, fi = 0, f = 0, sv = 0, vtop = 0; let exp = 0; const lens = [0, 0, 0]; let n = 0;
  for (let k = 0; k < 20; k++) {
    const mk = (l: number, s: Style) => { const p = makePlayer(1, 100, 25, l, l, 0, r, { style: s }); p.aff = [65, 65, 65, 65]; p.form = 0; return p; };
    const A = mk(la, sa), B = mk(lb, sb), e = new Engine(A, B, surf, 0, r, [false, false], 'elite');
    exp += (pServe(rate(A, surf), rate(B, surf), surf) ) / 20;
    for (let i = 0; i < N / 20; i++) { let sec = false; for (;;) { e.reset(0, (i % 2) as 0 | 1, sec); let g = 0; while (e.phase !== 'dead' && g++ < 9000) e.tick(TICK); if (g >= 9000) { console.log('travou', e.phase, e.shots, e.ballOn, e.t.toFixed(1), JSON.stringify(e.ball)); break; } if (e.winner < 0) { sec = true; continue; } break; }
      e.act[0].fat = e.act[1].fat = 10; e.events.length = 0; n++; if (e.winner === 0) won++; }
    const [x, y] = e.stats; aces += x.aces; df += x.df; ue += x.ue + y.ue; wn += x.win + y.win; f += x.first; fi += x.firstIn; vtop = Math.max(vtop, x.top); for (const l of e.rallies) { sh += l; lens[l <= 4 ? 0 : l <= 8 ? 1 : 2]++; }
  }
  const pc = (v: number) => (100 * v / n).toFixed(1).padStart(5);
  console.log(`${surf} ${la}${sa} x ${lb}${sb} | saque ${pc(won)}% (modelo ${(exp * 100).toFixed(1)}) ace ${pc(aces)} df ${pc(df)} 1ºin ${(100 * fi / f).toFixed(0)} UE ${pc(ue)} W ${pc(wn)} rali ${(sh / n).toFixed(1)} [${lens.map((v) => (100 * v / n).toFixed(0)).join('/')}] vmax ${vtop.toFixed(0)}`);
}
for (const s of ['H', 'C', 'G', 'I'] as Surf[]) { run(85, 85, s); }
run(45, 45, 'H'); run(45, 45, 'C'); run(65, 65, 'H');
for (const s of ['H', 'C', 'G'] as Surf[]) { run(85, 70, s); run(70, 85, s); }
run(80, 80, 'G', 'S', 'D'); run(80, 80, 'C', 'S', 'D'); run(80, 80, 'G', 'D', 'S'); run(80, 80, 'C', 'D', 'S');
