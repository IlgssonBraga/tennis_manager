import { cityOf, BY_WEEK, EVENTS, CAT_NAME } from '../data/events';
import { afterRanking, matchBonus, type MatchLog, news, pay, type Plan, settleUser, tripCost, userWeek } from './career';
import { quickMatch, rate } from './matchSim';
import { Rng } from './rng';
import { buildEntries, closeEvent, endWeek, finalists, mapOf, openEvent, simWeek, wk, type World, yearOf } from './season';
import { createRR, formatOf, type Outcome, playRound } from './tournament';
import type { Ev, Player } from './types';

const withRng = <T>(w: World, f: (r: Rng) => T): T => { const r = new Rng(w.seed); const v = f(r); w.seed = r.s; return v; };
export const meOf = (w: World): Player => w.players.find((p) => p.id === w.me)!;
const ents = (w: World, r: Rng) => { if (!w.ents) w.ents = [...buildEntries(w, r)]; return new Map(w.ents); };

/** O usuário chega ao torneio. Devolve como entrou; 'out' = lista cheia, escolha outro. */
export function enter(w: World, evId: number): 'direct' | 'wc' | 'qualy' | 'out' {
  return withRng(w, (r) => {
    const e = EVENTS[evId], me = meOf(w), m = mapOf(w), get = (i: number) => m.get(i)!;
    if (e.cat === 'Finals' || e.cat === 'NextGen') { const f = finalists(w, e.cat).map((p) => p.id); if (!f.includes(w.me)) return 'out'; ents(w, r); w.live = createRR(evId, w.W, f, r); }
    else {
      const E = ents(w, r), list = [...(E.get(evId) ?? []), w.me]; const o = openEvent(w, e, list, get, r); if (o.meStatus === 'out' || !o.meStatus) return 'out';
      w.live = o.live; if (o.meStatus !== 'direct') { trip(w, e, me); step(w, r); return o.meStatus; }
    }
    trip(w, e, me); step(w, r); return 'direct';
  });
}
function trip(w: World, e: Ev, me: Player) { const c = tripCost(me, e, w.user!); pay(w, `Viagem para ${cityOf(e)}`, -c.travel); pay(w, `Hospedagem em ${cityOf(e)}`, -c.stay); w.played = 0; w.lastWeek = []; }
/** joga rodadas até a próxima partida do usuário ou o fim */
function step(w: World, r: Rng) { const m = mapOf(w), get = (i: number) => m.get(i)!, l = w.live!; let n = 0; while (l.phase !== 'end' && !l.pending && n++ < 20) playRound(l, get, r, w.me); }
export const alive = (w: World) => !!w.live?.pending;

/** Registra o resultado da partida do usuário e segue o torneio. */
export function report(w: World, won: boolean, scoreMine: string) {
  withRng(w, (r) => {
    const l = w.live!, p = l.pending!, m = mapOf(w), get = (i: number) => m.get(i)!, me = meOf(w), o = get(p.opp), e = EVENTS[l.ev]; const flip = (s: string) => s.replace(/(\d+)-(\d+)/g, '$2-$1');
    const log: MatchLog = { W: w.W, ev: l.ev, opp: o.id, name: `${o.first} ${o.last}`, nat: o.nat, rank: o.rank, won, score: scoreMine, code: p.code, surf: e.surf };
    w.user!.log.unshift(log); if (won) { me.w++; o.l++; } else { me.l++; o.w++; } w.played++;
    if (won && o.rank <= 100 && me.rank > o.rank + 50) news(w, `Vitória sobre ${o.first} ${o.last}, nº ${o.rank} do mundo.`, 'ok');
    if (w.user!.sponsor?.win && won) pay(w, 'Bônus por vitória', w.user!.sponsor.win);
    playRound(l, get, r, w.me, { won, score: won ? scoreMine : flip(scoreMine) }); step(w, r);
  });
}
/** Simulação direta da partida pendente, sem tela (usada em testes e no "simular tudo"). */
export function autoMatch(w: World) {
  const l = w.live!, me = meOf(w), o = w.players.find((p) => p.id === l.pending!.opp)!, e = EVENTS[l.ev];
  const x = withRng(w, (r) => quickMatch(rate(me, e.surf, matchBonus(w.user!, me)), rate(o, e.surf), e.surf, e.speed, formatOf(l), r)); tire(me, x.games, e.surf === 'C'); report(w, x.w === 0, x.score);
}
export function tire(me: Player, games: number, clay: boolean) { me.fat = Math.min(98, me.fat + games * (clay ? 0.42 : 0.36) * (1.3 - me.a[9] / 200)); }

export interface WeekReport { outcome: Outcome | null; ev: Ev | null; gains: number[]; from: number; to: number; ptsFrom: number; ptsTo: number; champ: number | null }
/** Fecha a semana (torneio ou não) e avança o calendário. */
export function closeWeek(w: World, plan: Plan): WeekReport {
  return withRng(w, (r) => {
    const me = meOf(w), l = w.live, E = ents(w, r), from = me.pts ? me.rank : 0, ptsFrom = me.pts; let outcome: Outcome | null = null, len = 1; w.lastWeek = [];
    if (l) { const m = mapOf(w); const res = closeEvent(w, l, (i) => m.get(i)!); outcome = res.find((o) => o.id === w.me) ?? null; if (outcome) settleUser(w, EVENTS[l.ev], outcome); if (EVENTS[l.ev].len > 1 && outcome && outcome.code <= 4) len = 2; }
    // regra dos obrigatórios: quem entraria direto e não joga leva zero que conta no ranking
    for (const e of BY_WEEK[wk(w.W)]) if (e.mand && e.id !== l?.ev && me.inj <= 0 && me.pts && w.cuts[e.id] && me.rank <= w.cuts[e.id][0]) { me.res.push([w.W + e.len, e.id, 0, 7, yearOf(w.W), 1]); news(w, `Você não jogou ${CAT_NAME[e.cat]} de ${cityOf(e)}: zero obrigatório no ranking.`, 'bad'); }
    simWeek(w, r, l, E); const u = userWeek(w, r, { ev: l ? EVENTS[l.ev] : null, matches: w.played, plan, len });
    const champ = l ? l.m!.r[l.m!.r.length - 1][0] : null; w.lastLive = l; w.live = null; w.ents = null; w.played = 0; endWeek(w, r);
    if (len === 2) { const keep = w.lastWeek; simWeek(w, r, null); endWeek(w, r); w.lastWeek = [...keep, ...w.lastWeek]; }
    delete w.user!.plan[w.W - 1]; delete w.user!.plan[w.W - 2]; afterRanking(w, r);
    return { outcome, ev: l ? EVENTS[l.ev] : null, gains: u.gains, from, to: me.pts ? me.rank : 0, ptsFrom, ptsTo: me.pts, champ };
  });
}
