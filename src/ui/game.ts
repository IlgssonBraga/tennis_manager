import { useEffect, useState } from 'preact/hooks';
import type { World } from '../core/season';
import { saveWorld } from '../store/db';
import { meOf, type WeekReport } from '../core/flow';
import type { Player, Surf } from '../core/types';

export type Tab = 'inicio' | 'calendario' | 'torneio' | 'ranking' | 'treino' | 'comissao' | 'financas' | 'perfil' | 'ajustes';
export const G = { w: null as World | null, slot: 1, tab: 'inicio' as Tab, sheet: null as null | { k: 'player'; id: number } | { k: 'event'; id: number } | { k: 'mais' }, report: null as WeekReport | null, match: false, practice: null as null | { surf: Surf; opp: number }, toast: '', saveErr: false };
(globalThis as any).__G = G;
const subs = new Set<() => void>();
export const bump = () => subs.forEach((f) => f());
export function useGame() { const [, s] = useState(0); useEffect(() => { const f = () => s((x) => x + 1); subs.add(f); return () => { subs.delete(f); }; }, []); return G; }
export const go = (t: Tab) => { G.tab = t; G.sheet = null; bump(); document.querySelector('main')?.scrollTo(0, 0); };
export const sheet = (s: typeof G.sheet) => { G.sheet = s; bump(); };
export const save = () => { if (G.w) saveWorld(G.slot, G.w).then(() => { if (G.saveErr) { G.saveErr = false; bump(); } }, () => { G.saveErr = true; bump(); }); };
export const commit = () => { save(); bump(); };
let tt = 0; export const toast = (m: string) => { G.toast = m; bump(); clearTimeout(tt); tt = window.setTimeout(() => { G.toast = ''; bump(); }, 3800); };
export const me = (): Player => meOf(G.w!);
export const usd = (v: number) => `${v < 0 ? '−' : ''}US$ ${Math.abs(Math.round(v)).toLocaleString('pt-BR')}`;
export const num = (v: number) => v.toLocaleString('pt-BR');
/** segunda-feira da semana absoluta W */
export function dateOf(W: number) { const y = 2027 + Math.floor(W / 52), d = new Date(Date.UTC(y, 0, 4)); d.setUTCDate(4 - ((d.getUTCDay() + 6) % 7) + (((W % 52) + 52) % 52) * 7); return d; }
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const dm = (W: number) => { const d = dateOf(W); return `${d.getUTCDate()} ${MES[d.getUTCMonth()]}`; };
