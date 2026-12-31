// "Humano" com atraso e imprecisão, pelos mesmos comandos da tela, contra IA de mesmo nível
import { Engine, TICK, type Diff } from '../src/match/engine'; import { Rng } from '../src/core/rng'; import { makePlayer } from '../src/core/population';
for (const [me, op] of [[40, 40], [40, 50], [75, 75], [85, 85]]) for (const d of ['ini', 'pro', 'elite'] as Diff[]) for (const skill of [0.5, 0.9]) {
  const r = new Rng(3); let won = 0, n = 0, sv = 0, sn = 0, len = 0, fault = 0, f = 0;
  for (let k = 0; k < 24; k++) { const mk = (l: number) => { const p = makePlayer(1, 9, 25, l, l, 0, r, { style: 'A' }); p.form = 0; p.aff = [65, 65, 65, 65]; return p; }, e = new Engine(mk(me), mk(op), 'H', 0, r, [true, false], d);
    for (let i = 0; i < 24; i++) { const srv = (i >> 1) % 2 as 0 | 1; let sec = false; for (;;) { e.reset(srv, (i % 2) as 0 | 1, sec); let g = 0, lag = 0, tm = 0.78 + r.norm(0, 0.1 * (1.15 - skill)), aim = 0, armD = r.range(0.8, 1.6);
        while (e.phase !== 'dead' && g++ < 9000) { const I = e.input, a = e.act[0];
          if (e.phase === 'pre' && srv === 0) { I.shot = sec ? 'top' : 'flat'; I.held = true; I.mx = r.pick([-1, 0, 1]) * 0.8; } else if (e.phase === 'toss' && srv === 0) { if (e.meter > tm) { I.held = false; I.shot = null; } }
          else if (e.phase === 'live' && e.last === 1) { lag += TICK; if (lag > 0.32 - skill * 0.14) { const it = e.intercept(0); if (it) { const dx = it.x - a.x, dy = it.y - a.y, q = Math.hypot(dx, dy); if (q < armD || it.t < 0.25) { I.held = true; I.shot ??= r.chance(0.75) ? 'top' : r.chance(0.5) ? 'flat' : 'slice'; I.mx = aim; I.my = 0.2; } else { I.held = false; I.shot = null; I.mx = dx / q; I.my = dy / q; } } } }
          else { lag = 0; I.held = false; I.shot = null; I.mx = Math.abs(a.x) > 0.6 ? -Math.sign(a.x) : 0; I.my = a.y > -12.2 ? -0.7 : a.y < -13.4 ? 0.7 : 0; aim = (r.chance(0.5 + skill * 0.3) ? -Math.sign(e.act[1].x || 1) : r.pick([-1, 1])) * r.range(0.4, 0.95); armD = r.range(0.8, 1.6); }
          e.tick(TICK); e.events.length = 0; }
        if (srv === 0) f++; if (e.winner < 0) { if (srv === 0) fault++; sec = true; continue; } break; }
      n++; len += e.shots; if (e.winner === 0) won++; if (srv === 0) { sn++; if (e.winner === 0) sv++; } } }
  console.log(`eu ${me} x ${op} ${d} mão ${skill} pontos ${(100 * won / n).toFixed(0)}% no saque ${(100 * sv / sn).toFixed(0)}% rali ${(len / n).toFixed(1)} falta ${(100 * fault / f).toFixed(0)}%`);
}
