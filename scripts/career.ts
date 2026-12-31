import { createWorld, warmupWeek } from '../src/core/season'; import { startCareer, forecast, weekEvents, tripCost, SKILLS, FOCUS } from '../src/core/career'; import { alive, autoMatch, closeWeek, enter, meOf } from '../src/core/flow'; import { level } from '../src/core/population'; import { CAT_ORDER } from '../src/data/events'; import type { Cat } from '../src/core/types';
const YEARS = 10; for (const [seed, talent] of [[1, 'normal'], [2, 'promessa'], [3, 'promessa'], [4, 'fenomeno'], [5, 'fenomeno']] as [number, any][]) {
  const w = createWorld(seed); for (let i = 0; i < 52; i++) warmupWeek(w); startCareer(w, { first: 'Teste', last: 'Silva', nat: 'BRA', hand: 'D', bh: 2, h: 186, style: 'A', look: 'M', face: 1, faceOpt: {}, extra: [], talent });
  let k = 0, T: Record<string, number> = {}; let line = `${talent} `; const fo = FOCUS.map((f) => f.id);
  while (w.W < 52 * YEARS) {
    const me = meOf(w), u = w.user!; u.focus = [fo[(w.W >> 2) % 6], fo[((w.W >> 2) + 2) % 6]]; if (u.offers.length) { const o = u.offers[0]; o.until = w.W + 52; u.sponsor = o; u.offers = []; }
    // troca de técnico quando sobra caixa
    if (w.W % 13 === 0) for (const r of ['coach', 'fit', 'physio'] as const) { const c = u.market.filter((s) => s.role === r && (me.pts ? me.rank : 9999) <= s.minRank && s.wage * 30 < u.money).sort((a, b) => b.lv - a.lv)[0]; if (c && c.lv > (u.staff[r]?.lv ?? 0)) u.staff[r] = c; }
    let entered = false;
    if (me.inj <= 0 && me.fat < 42 && k++ % 3 !== 2) {
      const pref = (c: Cat) => CAT_ORDER.indexOf(c); const ev = weekEvents(w.W).map((e) => ({ e, f: forecast(w, me, e), c: tripCost(me, e, u) })).filter((x) => x.f === 'direto' || x.f === 'quali' || x.f === 'convite').sort((a, b) => { const s = (x: typeof a) => pref(x.e.cat) * 2 + (x.f === 'quali' ? 2.6 : 0) + (x.c.travel + x.c.stay) / Math.max(400, u.money / 25) - (x.f === 'convite' ? 0 : 0); return s(a) - s(b); });
      for (const x of ev.slice(0, 4)) if (enter(w, x.e.id) !== 'out') { entered = true; break; }
      if (entered) { let g = 0; while (alive(w) && g++ < 12) autoMatch(w); }
    }
    const rep = closeWeek(w, me.fat > 45 || me.inj > 0 ? 'rest' : u.money < 1500 ? 'teach' : 'train'); if (rep.outcome?.code === 0) T[rep.ev!.cat] = (T[rep.ev!.cat] ?? 0) + 1;
    if (w.W % 52 === 0) line += `| ${w.W / 52}a nv${level(me).toFixed(0)} #${me.pts ? me.rank : '-'} $${(u.money / 1000).toFixed(0)}k${u.loan ? ' dív' + (u.loan / 1000).toFixed(0) : ''} `;
  }
  console.log(line, JSON.stringify(T), 'V-D', meOf(w).w, meOf(w).l, 'melhor', meOf(w).high);
}
