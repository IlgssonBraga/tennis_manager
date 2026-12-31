import type { Actor, Engine } from './engine';
import { clamp, lerp } from '../core/rng';

export type Proj = (x: number, y: number, z: number) => [number, number, number]; // sx, sy, px por metro
export interface Kit { skin: string; hair: string; shirt: string; shorts: string; band: string | null; bald: boolean }
type V = [number, number, number]; // direita, frente, cima (metros, relativo ao jogador)
const mix = (a: V, b: V, t: number): V => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const ease = (t: number) => t * t * (3 - 2 * t);

/** Esqueleto procedural: corrida, armação, contato e terminação, tudo projetado em perspectiva. */
export function drawFigure(g: CanvasRenderingContext2D, P: Proj, c: Actor, e: Engine, me: 0 | 1, kit: Kit) {
  const H = c.p.h / 186, L = c.p.hand === 'D' ? 1 : -1, sp = Math.hypot(c.vx, c.vy), run = clamp(sp / 5, 0, 1), ph = c.run * 2.5;
  const w = (v: V): V => [c.x + c.f * v[0], c.y + c.f * v[1], v[2] * H];
  const pt = (v: V) => P(...w(v));
  // direção do movimento em coordenadas do jogador
  const dr = sp > 0.3 ? (c.vx * c.f) / sp : 0, df = sp > 0.3 ? (c.vy * c.f) / sp : 0;
  const bob = Math.abs(Math.sin(ph)) * 0.05 * run, crouch = c.swing?.kind === 'serve' ? -0.02 : 0.08 * (1 - run * 0.4), lean = 0.08 + run * 0.08;
  const hipZ = 0.93 - crouch + bob, shZ = 1.45 - crouch + bob;
  const feet: V[] = [], knees: V[] = [];
  for (const s of [-1, 1]) {
    const a = Math.sin(ph + (s > 0 ? Math.PI : 0)), lift = Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * 0.24 * run, spread = lerp(0.24, 0.1, run);
    const ft: V = [s * spread + dr * a * 0.42 * run, df * a * 0.42 * run, 0.05 + lift]; feet.push(ft);
    knees.push([lerp(s * 0.1, ft[0], 0.5) + s * 0.03, ft[1] * 0.5 + 0.12 + lift * 0.4, (hipZ + ft[2]) * 0.5]);
  }
  const hips: V[] = [[-0.1, 0, hipZ], [0.1, 0, hipZ]];
  let turn = 0; let hand: V = [0.16 * L, 0.38, 1.02 - crouch], head: V = [0.02 * L, 0.55, 1.42 - crouch], off: V = [-0.08 * L, 0.42, 1.12 - crouch]; let two = true;
  const S = c.swing, serving = e.server === me && (e.phase === 'toss' || e.phase === 'pre');
  if (S && S.kind !== 'serve' && S.kind !== 'smash') {
    const sd = (S.side * c.f) as number, z = clamp(S.z / H, 0.35, 1.9), t = ease(clamp(S.t / 0.2, 0, 1)), back = ease(clamp((S.t - 0.34) / 0.2, 0, 1));
    const c0: V = [0.52 * sd, 0.42, z], h0: V = [0.98 * sd, 0.5, z + 0.02], c1: V = [-0.28 * sd, 0.36, 1.5], h1: V = [-0.62 * sd, 0.05, 1.72];
    const k = S.kind === 'vol' ? 0.25 : 1; hand = mix(mix(c0, c1, t * k), hand, back); head = mix(mix(h0, h1, t * k), head, back); turn = lerp(0.5, -0.5, t) * sd * (1 - back); two = S.kind === 'bh' && c.p.bh === 2; if (!two) off = [-0.45 * sd, 0.2, 1.15];
  } else if (S) {
    const t = ease(clamp(S.t / 0.22, 0, 1)), back = ease(clamp((S.t - 0.4) / 0.28, 0, 1)); two = false;
    hand = mix(mix([0.2 * L, 0.25, 2.12], [-0.3 * L, 0.5, 0.95], t), hand, back); head = mix(mix([0.22 * L, 0.34, 2.72], [-0.55 * L, 0.45, 0.7], t), head, back); off = mix([-0.2 * L, 0.2, 1.1], off, back);
  } else if (serving) {
    two = false;
    if (e.phase === 'toss') { const t = ease(clamp(e.meter / 0.7, 0, 1)); hand = mix([0.25 * L, 0.3, 0.95], [0.38 * L, -0.12, 1.72], t); head = mix([0.2 * L, 0.7, 1.0], [0.3 * L, -0.3, 2.2], t); off = mix([-0.15 * L, 0.4, 0.95], [-0.15 * L, 0.35, 2.05], ease(clamp(e.meter / 0.5, 0, 1))); if (e.meter > 0.85) off = [-0.3 * L, 0.3, 1.3]; }
    else { hand = [0.22 * L, 0.35, 0.95]; head = [0.18 * L, 0.8, 1.05]; off = [-0.05 * L, 0.45, 0.92]; }
  } else if (c.armed && c.g && e.phase === 'live' && e.last !== me) {
    const sd = Math.sign((e.ball.x + e.ball.vx * c.g.t * 0.7 - c.x) * c.f) || L, fh = sd === L, k = ease(clamp(c.prep / 0.25, 0, 1)), go = ease(clamp(1 - c.g.t / 0.13, 0, 1)), z = clamp(c.g.z / H, 0.35, 1.8);
    const b: V = [0.6 * sd, -0.3, 1.12], bh: V = [0.92 * sd, -0.62, 1.5]; hand = mix(mix(hand, b, k), [0.52 * sd, 0.42, z], go); head = mix(mix(head, bh, k), [0.98 * sd, 0.5, z], go); turn = 0.6 * sd * k * (1 - go * 0.3); two = !fh && c.p.bh === 2; if (!two) off = [0.1 * sd, 0.42, 1.2];
  } else if (run > 0.3) { two = false; const a = Math.sin(ph) * 0.25; hand = [0.32 * L, 0.2 + a, 1.05]; head = [0.4 * L, 0.65 + a, 1.25]; off = [-0.32 * L, 0.2 - a, 1.05]; }
  if (two) off = mix(hand, head, 0.18);
  const ct = Math.cos(turn), stn = Math.sin(turn), sh: V[] = [[-0.2 * ct, -0.2 * stn * -1 + lean, shZ], [0.2 * ct, 0.2 * stn * -1 + lean, shZ]];
  const line = (pts: V[], wd: number, col: string) => { g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.beginPath(); let k = 0; for (const v of pts) { const [x, y, s] = pt(v); k = s; g === null; if (v === pts[0]) g.moveTo(x, y); else g.lineTo(x, y); } g.lineWidth = Math.max(1, wd * k); g.stroke(); };
  const shi = L > 0 ? 1 : 0, elbow = (a: V, b: V): V => { const m = mix(a, b, 0.5); return [m[0] + (m[0] - 0) * 0.15, m[1] - 0.06, m[2] - 0.1]; };
  const racket = () => {
    line([hand, mix(hand, head, 0.45)], 0.035, '#1b1d1e'); const [x, y, s] = pt(mix(hand, head, 0.78)), [hx, hy] = pt(hand), [tx, ty] = pt(head), ang = Math.atan2(ty - hy, tx - hx), len = Math.hypot(tx - hx, ty - hy);
    g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.ellipse(0, 0, Math.max(len * 0.3, 0.13 * s), 0.125 * s, 0, 0, 7); g.fillStyle = 'rgba(255,255,255,.28)'; g.fill(); g.lineWidth = Math.max(1, 0.03 * s); g.strokeStyle = '#1b1d1e'; g.stroke(); g.restore();
  };
  const armR = () => { line([sh[shi], elbow(sh[shi], hand), hand], 0.085, kit.skin); line([sh[shi], mix(sh[shi], elbow(sh[shi], hand), 0.6)], 0.125, kit.shirt); };
  const armO = () => { line([sh[1 - shi], elbow(sh[1 - shi], off), off], 0.085, kit.skin); line([sh[1 - shi], mix(sh[1 - shi], elbow(sh[1 - shi], off), 0.6)], 0.125, kit.shirt); };
  // sombra
  const [ox, oy, os] = P(c.x + 0.12, c.y, 0); g.fillStyle = 'rgba(10,14,16,.24)'; g.beginPath(); g.ellipse(ox, oy, 0.48 * os, 0.19 * os, 0, 0, 7); g.fill();
  const far = c.f < 0, front = hand[1] > 0.1; if (!far && front) { racket(); armO(); armR(); }
  for (const i of [0, 1]) { line([hips[i], knees[i], feet[i]], 0.115, kit.skin); line([mix(knees[i], feet[i], 0.72), feet[i]], 0.12, '#f4f4f0'); const toe: V = [feet[i][0], feet[i][1] + 0.12, feet[i][2]]; line([feet[i], toe], 0.115, '#22262a'); line([hips[i], mix(hips[i], knees[i], 0.72)], 0.19, kit.shorts); }
  g.fillStyle = kit.shirt; const q = [pt(sh[0]), pt(sh[1]), pt([0.15, 0, hipZ - 0.02]), pt([-0.15, 0, hipZ - 0.02])]; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.strokeStyle = kit.shirt; g.lineJoin = 'round'; g.lineWidth = 0.12 * os; g.stroke();
  line([[-0.13, 0, hipZ - 0.03], [0.13, 0, hipZ - 0.03]], 0.13, kit.shorts);
  // cabeça
  const hc: V = [0, lean + 0.05, shZ + 0.27]; line([[0, lean, shZ], hc], 0.1, kit.skin); const [hx, hy, hs] = pt(hc), R = 0.128 * hs;
  g.fillStyle = kit.skin; g.beginPath(); g.ellipse(hx, hy, R * 0.88, R * 1.08, 0, 0, 7); g.fill();
  if (!kit.bald) { g.fillStyle = kit.hair; g.beginPath(); if (far) { g.ellipse(hx, hy - R * 0.28, R * 0.95, R * 0.92, 0, Math.PI, 0); g.closePath(); } else g.ellipse(hx, hy - R * 0.12, R * 0.96, R * 1.04, 0, 0, 7); g.fill(); }
  if (kit.band) { g.strokeStyle = kit.band; g.lineWidth = Math.max(1, R * 0.3); g.beginPath(); g.moveTo(hx - R * 0.92, hy - R * 0.24); g.lineTo(hx + R * 0.92, hy - R * 0.24); g.stroke(); }
  if (far || !front) { armO(); armR(); racket(); }
}
