import type { ComponentChildren } from 'preact';
import { faceSVG, type FaceOpt } from '../face/face';
import { ageOf } from '../core/population';
import { ATTRS, type Ev, fullName, type Player, type Surf, SURF_NAME } from '../core/types';
import { cityOf, CAT_NAME } from '../data/events';
import { NATIONS } from '../data/nations';
import { G, sheet } from './game';

/** Q cuja perna é a linha de saque */
export const Logo = () => <span class="logo" role="img" aria-label="Qualy"><svg viewBox="0 0 62 74" aria-hidden="true"><path d="M31 4C15 4 6 13 6 36s9 32 25 32 25-9 25-32S47 4 31 4Zm0 14c8 0 10 5 10 18s-2 18-10 18-10-5-10-18 2-18 10-18Z" fill="currentColor" fill-rule="evenodd" /><path d="M31 61h52v7H31z" fill="var(--ball)" /></svg><span>ualy</span></span>;
export function Face({ p, size = 40 }: { p: { face: number; look: string; born?: number; age?: number; id?: number }; size?: number }) {
  const w = G.w, age = p.age ?? (w && p.born ? ageOf({ born: p.born }, w.W) : 20); const o: FaceOpt | undefined = w && p.id === w.me && p.born ? w.user!.faceOpt : undefined;
  return <span class="face" style={`width:${size}px;height:${Math.round(size * 1.28)}px`} dangerouslySetInnerHTML={{ __html: faceSVG(p.face, p.look, age, o) }} />;
}
export const Nat = ({ c }: { c: string }) => <span class="nat" title={NATIONS[c]?.name}>{c}</span>;
export const Surface = ({ s }: { s: Surf }) => <span class={`tag S-${s}`}>{SURF_NAME[s]}</span>;
export const Sec = ({ t, a, children }: { t: string; a?: ComponentChildren; children: ComponentChildren }) => <section class="sec"><header><h2>{t}</h2>{a}</header>{children}</section>;
export function Seg<T extends string>({ v, o, on, label }: { v: T; o: [T, string][]; on: (v: T) => void; label: string }) { return <div class="seg" role="group" aria-label={label}>{o.map(([k, n]) => <button type="button" class={k === v ? 'on' : ''} aria-pressed={k === v} onClick={() => on(k)}>{n}</button>)}</div>; }
export const PName = ({ p, full }: { p: Player; full?: boolean }) => <button type="button" class="lnk" onClick={(e) => { e.stopPropagation(); sheet({ k: 'player', id: p.id }); }}>{full ? fullName(p) : `${p.first[0]}. ${p.last}`}</button>;
export const Attrs = ({ a, up }: { a: number[]; up?: number[] }) => <div>{['Golpes', 'Físico', 'Mental'].map((g) => <div style="margin-bottom:12px"><h3 style="margin-bottom:4px">{g}</h3>{ATTRS.map(([n, k], i) => k === g && <div class="at"><span>{n}</span><i class={up && up[i] > 0.3 ? 'up' : ''} style={`--v:${a[i]};--u:${up ? Math.max(1.2, up[i]) : 0}`} /><b>{Math.round(a[i])}</b></div>)}</div>)}</div>;
export const evName = (e: Ev) => `${CAT_NAME[e.cat]} ${cityOf(e)}`;
export const evTitle = (e: Ev) => e.cat === 'GS' ? ({ Melbourne: 'Aberto da Austrália', Paris: 'Roland Garros', Londres: 'Wimbledon', 'Nova York': 'US Open' } as Record<string, string>)[e.city] : e.cat === 'Finals' ? 'ATP Finals' : e.cat === 'NextGen' ? 'Next Gen Finals' : '';
export function Sheet({ children, onClose, modal }: { children: ComponentChildren; onClose: () => void; modal?: boolean }) { return <div class="ov" onClick={(e) => e.target === e.currentTarget && onClose()} onKeyDown={(e) => e.key === 'Escape' && onClose()}><div class={modal ? 'md' : 'sh'} role="dialog" aria-modal="true" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>{!modal && <button type="button" class="btn o s x" onClick={onClose}>Fechar</button>}{children}</div></div>; }
