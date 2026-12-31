import { cityOf, EVENTS, isTour, BY_WEEK, CAT_NAME, roundOf } from '../data/events';
import { NATIONS } from '../data/nations';
import { NAME_POOLS } from '../data/names';
import { level, makePlayer, nationFor } from './population';
import { clamp, Rng } from './rng';
import { A, type Ev, type Player, type Style, STYLE_NAME, SURFS, type Surf, ROUND_NAME } from './types';
import { finalists, type World } from './season';
import type { Outcome } from './tournament';

export type Role = 'coach' | 'fit' | 'physio' | 'mental';
export const ROLE_NAME: Record<Role, string> = { coach: 'Técnico', fit: 'Preparador físico', physio: 'Fisioterapeuta', mental: 'Psicólogo' };
/** Habilidade de técnico: at = atributos com treino acelerado · match = bônus em jogo quando combina com o estilo · surf = evolução no piso */
export interface Skill { id: string; name: string; desc: string; at: number[]; styles: Style[]; match: Partial<Record<number, number>>; surf?: Surf }
export const SKILLS: Skill[] = [
  { id: 'saibro', name: 'Escola do saibro', desc: 'Topspin, pernas e paciência no saibro.', at: [A.FH, A.STA, A.SPD], styles: ['D', 'A', 'T'], match: { [A.STA]: 3, [A.FH]: 1 }, surf: 'C' },
  { id: 'saque', name: 'Primeiro saque', desc: 'Mecânica, potência e percentual de saque.', at: [A.SP, A.SA], styles: ['S', 'V', 'A'], match: { [A.SP]: 2, [A.SA]: 3 } },
  { id: 'rede', name: 'Subida à rede', desc: 'Transição, voleio e toque.', at: [A.VO, A.TO, A.SL], styles: ['V', 'S', 'T'], match: { [A.VO]: 4 }, surf: 'G' },
  { id: 'forehand', name: 'Forehand dominante', desc: 'Constrói o ponto em volta do forehand.', at: [A.FH, A.STR], styles: ['A', 'S'], match: { [A.FH]: 3 } },
  { id: 'devolucao', name: 'Devolução agressiva', desc: 'Leitura de saque e pressão no segundo.', at: [A.RT, A.TAC], styles: ['D', 'T', 'A'], match: { [A.RT]: 3 } },
  { id: 'backhand', name: 'Backhand na paralela', desc: 'Backhand que muda a direção do rali.', at: [A.BH, A.FOC], styles: ['D', 'T'], match: { [A.BH]: 3 } },
  { id: 'muralha', name: 'Muralha', desc: 'Consistência, defesa e contra-ataque.', at: [A.FOC, A.SPD, A.STA], styles: ['D'], match: { [A.FOC]: 3, [A.SPD]: 1 } },
  { id: 'grama', name: 'Especialista em grama', desc: 'Slice, saque aberto e pontos curtos.', at: [A.SL, A.SA, A.VO], styles: ['V', 'S'], match: { [A.SL]: 3, [A.SA]: 1 }, surf: 'G' },
  { id: 'indoor', name: 'Ritmo de indoor', desc: 'Bola na subida e golpes retos.', at: [A.BH, A.FH, A.TAC], styles: ['A', 'S'], match: { [A.BH]: 1, [A.FH]: 1, [A.TAC]: 2 }, surf: 'I' },
  { id: 'dura', name: 'Primeiro golpe', desc: 'Saque mais um, na quadra dura.', at: [A.SA, A.FH], styles: ['A', 'S', 'T'], match: { [A.SA]: 1, [A.FH]: 2 }, surf: 'H' },
  { id: 'estrategista', name: 'Estrategista', desc: 'Plano de jogo para cada adversário.', at: [A.TAC, A.TO], styles: ['T', 'V', 'D'], match: { [A.TAC]: 5, [A.NRV]: 1 } },
  { id: 'formador', name: 'Formador de jovens', desc: 'Tudo evolui mais rápido até os 21 anos.', at: [], styles: ['A', 'D', 'S', 'T', 'V'], match: {} },
];
export const skillOf = (id: string) => SKILLS.find((s) => s.id === id)!;
export interface Staff { id: number; role: Role; first: string; last: string; nat: string; age: number; face: number; look: string; lv: number; wage: number; minRank: number; style?: Style; skills: string[] }

export type Plan = 'train' | 'rest' | 'teach';
export const FOCUS: { id: string; name: string; at: number[]; desc: string }[] = [
  { id: 'saque', name: 'Saque', at: [A.SP, A.SA], desc: 'Potência e precisão' }, { id: 'fundo', name: 'Fundo de quadra', at: [A.FH, A.BH], desc: 'Forehand e backhand' },
  { id: 'devolucao', name: 'Devolução', at: [A.RT, A.TAC], desc: 'Devolução e leitura' }, { id: 'rede', name: 'Rede e toque', at: [A.VO, A.TO, A.SL], desc: 'Voleio, curta e slice' },
  { id: 'fisico', name: 'Físico', at: [A.SPD, A.STA, A.STR], desc: 'Velocidade, resistência, força' }, { id: 'mental', name: 'Mental', at: [A.FOC, A.NRV], desc: 'Foco e frieza' },
];
export interface Sponsor { name: string; week: number; win: number; until: number; tier: number }
export interface Tx { W: number; what: string; v: number }
export interface MatchLog { W: number; ev: number; opp: number; name: string; nat: string; rank: number; won: boolean; score: string; code: number; surf: Surf }
export interface News { W: number; t: string; k: 'ok' | 'bad' | 'info' }
export interface UserState {
  money: number; loan: number; grants: number; earned: number; staff: Partial<Record<Role, Staff>>; market: Staff[]; marketW: number;
  focus: [string, string]; load: 1 | 2 | 3; plan: Record<number, number>; idle: Plan; sponsor: Sponsor | null; offers: Sponsor[]; tiers: number[];
  tx: Tx[]; log: MatchLog[]; news: News[]; hist: { W: number; rank: number; pts: number; lv: number }[]; diff: 'ini' | 'pro' | 'elite'; mode: 'play' | 'key' | 'sim'; faceOpt: { hair?: number; beard?: number; gear?: number }; lastSurf: Surf; tut: boolean; injName: string;
}

export const START_MONEY = 12000;
export interface NewGame { first: string; last: string; nat: string; hand: 'D' | 'C'; bh: 1 | 2; h: number; style: Style; look: string; face: number; faceOpt: UserState['faceOpt']; extra: number[]; talent: 'normal' | 'promessa' | 'fenomeno' }

function person(rng: Rng, nat: string): { first: string; last: string; nat: string; face: number; look: string } { const [f, l] = NAME_POOLS[NATIONS[nat].pool]; return { first: rng.pick(f), last: rng.pick(l), nat, face: rng.int(1, 2 ** 30), look: rng.weighted(NATIONS[nat].look) }; }
const WAGE: Record<Role, number> = { coach: 1, fit: 0.55, physio: 0.5, mental: 0.42 };
export function makeStaff(id: number, role: Role, lv: number, rng: Rng, nat?: string): Staff {
  const n = nat ?? nationFor(rng.int(30, 400), rng), wage = Math.round((60 + 2 ** (lv / 11.2) * 26) * WAGE[role] * rng.range(0.85, 1.15) / 10) * 10;
  const sk = role === 'coach' ? rng.shuffle(SKILLS.map((s) => s.id)).slice(0, lv > 45 ? 2 : 1) : [];
  const style = role === 'coach' ? (sk[0] ? rng.pick(skillOf(sk[0]).styles) : rng.pick(['A', 'D', 'S', 'T'] as Style[])) : undefined;
  return { id, role, ...person(rng, n), age: rng.int(33, 66), lv, wage, minRank: lv > 85 ? 60 : lv > 72 ? 200 : lv > 58 ? 500 : lv > 42 ? 1100 : 9999, style, skills: sk };
}
export function refreshMarket(w: World, rng: Rng) {
  const u = w.user!, out: Staff[] = []; let id = w.W * 100 + 10;
  for (let i = 0; i < 10; i++) out.push(makeStaff(id++, 'coach', clamp(Math.round(18 + i * 7.6 + rng.range(-5, 5)), 15, 97), rng));
  for (const r of ['fit', 'physio', 'mental'] as Role[]) for (let i = 0; i < 4; i++) out.push(makeStaff(id++, r, clamp(Math.round(24 + i * 20 + rng.range(-7, 7)), 15, 96), rng));
  u.market = out; u.marketW = w.W;
}

export function startCareer(w: World, n: NewGame) {
  const rng = new Rng(w.seed ^ 0x5bd1e995), pot = n.talent === 'fenomeno' ? 95 : n.talent === 'promessa' ? 85 : 80;
  const last = w.players[w.players.length - 1]; w.players.splice(w.players.indexOf(last), 1);
  const p: Player = makePlayer(w.nextId++, w.players.length + 1, 18, 38, pot, w.W, rng, { nat: n.nat, first: n.first, last: n.last, hand: n.hand, bh: n.bh, h: n.h, style: n.style, look: n.look, face: n.face });
  p.born = +(2027 + w.W / 52 - 18.05).toFixed(2); n.extra.forEach((v, i) => { p.a[i] = clamp(p.a[i] + v, 10, 70); }); p.rank = p.prev = w.players.length + 1; p.high = 9999; p.peak = 26; p.form = 0; p.fat = 5;
  w.players.push(p); w.me = p.id;
  const coach = makeStaff(1, 'coach', 24, rng, n.nat); coach.wage = 180; coach.style = n.style; coach.skills = ['formador'];
  w.user = { money: START_MONEY, loan: 0, grants: 0, earned: 0, staff: { coach }, market: [], marketW: 0, focus: ['fundo', 'saque'], load: 2, plan: {}, idle: 'train', sponsor: null, offers: [], tiers: [], tx: [{ W: w.W, what: 'Economias da família', v: START_MONEY }], log: [], news: [], hist: [], diff: 'pro', mode: 'play', faceOpt: n.faceOpt, lastSurf: 'H', tut: false, injName: '' };
  refreshMarket(w, rng); w.seed = rng.s;
  news(w, `${coach.first} ${coach.last} topou te treinar por US$ ${coach.wage} por semana. O circuito começa nos M15.`, 'info');
}
export const news = (w: World, t: string, k: News['k'] = 'info') => { w.user!.news.unshift({ W: w.W, t, k }); w.user!.news.length = Math.min(w.user!.news.length, 60); };
export function pay(w: World, what: string, v: number) { const u = w.user!; v = Math.round(v); if (!v) return; u.money += v; u.tx.unshift({ W: w.W, what, v }); u.tx.length = Math.min(u.tx.length, 220); }

/** aderência técnico-estilo: 1 combina, 0.5 parcial */
export const synergy = (s: Staff | undefined, st: Style) => (!s ? 0 : (s.style === st ? 0.6 : 0.15) + (s.skills.some((k) => skillOf(k).styles.includes(st)) ? 0.4 : 0));
/** bônus em jogo dados pela comissão */
export function matchBonus(u: UserState, p: Player): number[] {
  const b = Array(14).fill(0), c = u.staff.coach, k = synergy(c, p.style); if (c) for (const id of c.skills) for (const [i, v] of Object.entries(skillOf(id).match)) b[+i] += v! * k * (0.5 + c.lv / 130);
  if (u.staff.mental) { b[A.NRV] += u.staff.mental.lv * 0.05; b[A.FOC] += u.staff.mental.lv * 0.025; } if (u.staff.fit) b[A.STA] += u.staff.fit.lv * 0.03; return b;
}

/** Ganho de uma semana. f = fração da semana dedicada ao treino. Retorna o que subiu. */
export function train(w: World, p: Player, f: number, rng: Rng, matches = 0): number[] {
  const u = w.user!, age = 2027 + w.W / 52 - p.born, c = u.staff.coach, d = Array(14).fill(0), foc = u.focus.map((id) => FOCUS.find((x) => x.id === id)!);
  const ageK = age < 20 ? 1.2 : age < 23 ? 1.05 : age < 26 ? 0.8 : age < 29 ? 0.5 : age < 32 ? 0.28 : 0.12, load = [0, 0.7, 1, 1.28][u.load] * f;
  const young = c?.skills.includes('formador') && age < 21.5 ? 1.12 : 1, base = (0.36 + (c ? c.lv * 0.0078 * (0.72 + 0.28 * synergy(c, p.style)) : 0)) * ageK * young;
  const lv = level(p), room = clamp((p.pot - lv) / 26, 0, 1.15);
  for (let i = 0; i < 14; i++) {
    let k = 0.17 * load; if (foc[0].at.includes(i)) k += 1.42 * load / Math.sqrt(foc[0].at.length); if (foc[1].at.includes(i)) k += 0.86 * load / Math.sqrt(foc[1].at.length); k += matches * 0.085;
    if (c?.skills.some((s) => skillOf(s).at.includes(i))) k *= 1.28;
    if (i >= A.SPD && i <= A.STR && u.staff.fit) k *= 1 + u.staff.fit.lv * 0.006; if ((i === A.FOC || i === A.NRV) && u.staff.mental) k *= 1 + u.staff.mental.lv * 0.007;
    const cap = clamp((p.pot + 12 - p.a[i]) / 22, 0, 1.1); d[i] = base * k * (0.25 + 0.75 * room) * cap * rng.range(0.7, 1.3) * 0.62;
    // depois do auge, o físico cede sem manutenção
    if (age > 30) d[i] -= (0.006 + (age - 30) * 0.006) * (i >= A.SPD && i <= A.STR ? 1.8 : 1) * (1 - (u.staff.fit?.lv ?? 0) * 0.004);
    p.a[i] = clamp(p.a[i] + d[i], 10, 99);
  }
  return d;
}

const dist = (a: string, b: string) => (a === b ? 0 : NATIONS[a].cont === NATIONS[b].cont ? 1 : 2);
export function tripCost(p: Player, e: Ev, u: UserState): { travel: number; stay: number } {
  const d = dist(p.nat, e.nat), staff = Object.keys(u.staff).length, up = p.rank < 100 ? 2.6 : p.rank < 250 ? 1.5 : 1;
  const people = 1 + (p.rank < 400 ? staff : 0); // no começo o técnico orienta à distância
  return { travel: Math.round(([90, 260, 640][d] * (0.4 + 0.6 * people) * up) / 10) * 10, stay: isTour(e.cat) ? Math.round(140 * (people - 1) * up) : Math.round((e.cat.startsWith('CH') ? 120 : 190) * (0.5 + 0.5 * people)) };
}
export const weeklyWages = (u: UserState) => Object.values(u.staff).reduce((t, s) => t + (s?.wage ?? 0), 0);

/** resultado do torneio do usuário → dinheiro, notícias */
export function settleUser(w: World, e: Ev, o: Outcome) {
  const p = w.players.find((x) => x.id === w.me)!, u = w.user!; const tax = isTour(e.cat) ? 0.2 : 0.1; pay(w, `${CAT_NAME[e.cat]} ${cityOf(e)}: ${roundOf(e, o.code).toLowerCase()}`, o.money); u.earned += o.money; pay(w, 'Imposto retido na fonte', -o.money * tax);
  if (u.staff.coach && o.money > 2000) pay(w, 'Bônus do técnico (10%)', -o.money * 0.1);
  if (u.loan > 0 && o.money > 0) { const v = Math.min(u.loan, Math.round(o.money * 0.3)); u.loan -= v; pay(w, 'Parcela do empréstimo', -v); }
  if (o.code === 0) news(w, `Título em ${cityOf(e)}! ${CAT_NAME[e.cat]}, +${o.pts} pontos.`, 'ok'); else if (o.code <= 3) news(w, `${ROUND_NAME[o.code]} em ${cityOf(e)}. +${o.pts} pontos.`, 'ok');
  void p;
}
const BRANDS = ['Corda Norte', 'Vento Sul', 'Mar Alto', 'Aresta', 'Linha 13', 'Oficina Lobo', 'Trama', 'Cais', 'Ponto & Vírgula', 'Meridiano', 'Quintal', 'Farol'];
const TIERS: [number, number][] = [[800, 90], [400, 280], [200, 900], [100, 3200], [50, 9500], [20, 28000], [10, 65000], [3, 160000]];

/** Fecha a semana do usuário: treino, cansaço, contas, lesão, patrocínio. played = nº de jogos. */
export function userWeek(w: World, rng: Rng, o: { ev: Ev | null; matches: number; plan: Plan; len: number }): { gains: number[]; notes: string[] } {
  const u = w.user!, p = w.players.find((x) => x.id === w.me)!, notes: string[] = []; const hurt = p.inj > 0; let gains: number[] = Array(14).fill(0);
  const phys = u.staff.physio?.lv ?? 0;
  if (o.ev) { gains = train(w, p, clamp(0.55 - o.matches * 0.09, 0.05, 0.55), rng, o.matches); p.fat += 4 + (u.lastSurf !== o.ev.surf ? 4 : 0) + dist(p.nat, o.ev.nat) * 2.5; u.lastSurf = o.ev.surf; const i = SURFS.indexOf(o.ev.surf); p.aff[i] = clamp(p.aff[i] + 0.22 + o.matches * 0.13, 20, 95); }
  else if (hurt) { p.fat = Math.max(0, p.fat - 22); }
  else if (o.plan === 'train') { gains = train(w, p, 1, rng); p.fat += [0, 1, 9, 19][u.load]; const s = u.staff.coach?.skills.map((k) => skillOf(k).surf).find(Boolean); if (s) { const i = SURFS.indexOf(s); p.aff[i] = clamp(p.aff[i] + 0.25, 20, 95); } }
  else if (o.plan === 'rest') { p.fat = Math.max(0, p.fat - 26); gains = train(w, p, 0.1, rng); }
  else { gains = train(w, p, 0.35, rng); p.fat += 6; pay(w, 'Aulas no clube', 620); }
  for (let k = 0; k < o.len; k++) p.fat = Math.max(0, p.fat * (0.7 - phys * 0.0016) - 1);
  p.form = clamp(p.form * 0.88 + rng.norm(0, 0.55) + (o.matches > 1 ? 0.3 * Math.min(3, o.matches - 1) : 0) - (!o.ev && o.plan !== 'train' ? 0.15 : 0), -4, 4);
  for (let k = 0; k < o.len; k++) {
    pay(w, 'Salários da comissão', -weeklyWages(u)); pay(w, 'Moradia e alimentação', -(p.rank < 150 ? 700 : p.rank < 400 ? 260 : 110));
    if (u.sponsor) { pay(w, `Patrocínio ${u.sponsor.name}`, u.sponsor.week); if (u.sponsor.until <= w.W + k) { news(w, `Contrato com ${u.sponsor.name} terminou.`); u.sponsor = null; u.tiers = []; } }
  }
  if (hurt) { p.inj -= o.len; if (p.inj <= 0) { p.inj = 0; news(w, 'Liberado pelo departamento médico. Pode voltar a jogar.', 'ok'); } }
  else { const risk = (0.0035 + Math.max(0, p.fat - 32) * 0.0011 + (!o.ev && u.load === 3 && o.plan === 'train' ? 0.012 : 0)) * (1 - phys * 0.006) * o.len; if (rng.chance(risk)) { p.inj = Math.max(1, Math.round(rng.range(1, 7) * (1 - phys * 0.004))); u.injName = rng.pick(['abdominal', 'coxa', 'punho', 'ombro', 'tornozelo', 'lombar', 'cotovelo']); news(w, `Lesão: ${u.injName}. ${p.inj} semana${p.inj > 1 ? 's' : ''} parado.`, 'bad'); notes.push('lesão'); } }
  if (u.money < 0) {
    const age = 2027 + w.W / 52 - p.born, y = Math.floor(w.W / 52);
    if (age < 23 && u.grants <= y) { u.grants = y + 1; pay(w, 'Bolsa da federação', 5000); news(w, 'Sem caixa: a federação liberou uma bolsa anual de US$ 5.000.', 'ok'); }
    else { const v = Math.max(4000, -u.money + 3000); u.loan += Math.round(v * 1.15); pay(w, 'Empréstimo', v); news(w, `Conta no vermelho: empréstimo de US$ ${Math.round(v)} com 15% de juros. 30% dos prêmios vão para a dívida.`, 'bad'); }
  }
  return { gains, notes };
}
/** chamado já com o ranking novo */
export function afterRanking(w: World, rng: Rng) {
  const u = w.user!, p = w.players.find((x) => x.id === w.me)!; u.hist.push({ W: w.W, rank: p.pts ? p.rank : 0, pts: p.pts, lv: +level(p).toFixed(1) });
  if (w.W - u.marketW >= 13) refreshMarket(w, rng);
  if (p.pts && !u.sponsor) for (let i = TIERS.length - 1; i >= 0; i--) if (p.rank <= TIERS[i][0] && !u.tiers.includes(i)) { offer(w, i, rng); break; }
  if (p.pts && u.sponsor) for (let i = TIERS.length - 1; i > u.sponsor.tier; i--) if (p.rank <= TIERS[i][0] && !u.tiers.includes(i)) { offer(w, i, rng); break; }
  for (const t of [1000, 500, 200, 100, 50, 20, 10, 5, 1]) if (p.pts && p.rank <= t && !u.news.some((n) => n.t.startsWith(`Top ${t}`) || n.t.startsWith('Número 1')) && (u.hist.slice(0, -1).every((h) => !h.rank || h.rank > t))) { news(w, t === 1 ? 'Número 1 do mundo.' : `Top ${t}! Melhor ranking da carreira: ${p.rank}.`, 'ok'); break; }
}
function offer(w: World, i: number, rng: Rng) { const u = w.user!, v = TIERS[i][1]; for (let k = 0; k <= i; k++) if (!u.tiers.includes(k)) u.tiers.push(k); const [a, b] = rng.shuffle([...BRANDS]); u.offers = [{ name: a, week: Math.round(v * rng.range(0.95, 1.15)), win: 0, until: 0, tier: i }, { name: b, week: Math.round(v * 0.55), win: Math.round(v * rng.range(0.55, 0.75)), until: 0, tier: i }]; news(w, 'Duas propostas de patrocínio na mesa. Veja em Finanças.', 'ok'); }
export function signSponsor(w: World, s: Sponsor) { const u = w.user!; s.until = w.W + 52; u.sponsor = s; u.offers = []; news(w, `Contrato assinado com ${s.name} por um ano.`, 'ok'); }

/** previsão de entrada pelo corte da última edição */
export type Status = 'direto' | 'quali' | 'fora' | 'convite' | 'fechado';
export function forecast(w: World, p: Player, e: Ev): Status {
  if (e.cat === 'Finals' || e.cat === 'NextGen') return ((w.W % 52) + 52) % 52 !== e.w ? 'convite' : finalists(w, e.cat).some((x) => x.id === p.id) ? 'direto' : 'fora'; const c = w.cuts[e.id]; const r = p.pts ? p.rank : 9999; if (!c) return e.cat === 'M15' ? 'quali' : 'fora';
  if (p.pts && r <= c[0]) return 'direto'; if (e.cat === 'M15' || e.cat === 'M25') return e.cat === 'M15' || p.pts > 0 || c[1] >= 9999 ? 'quali' : 'quali'; return c[1] >= 9999 ? (p.pts ? 'quali' : 'fora') : r <= c[1] ? 'quali' : 'fora';
}
export const weekEvents = (w: number) => BY_WEEK[((w % 52) + 52) % 52];
export const styleLabel = (s: Style) => STYLE_NAME[s]; void EVENTS;
