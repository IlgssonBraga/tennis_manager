import type { Surf } from '../core/types';

export const COURT = { L: 11.885, W: 4.115, D: 5.485, S: 6.4, NET: 0.914, POST: 1.07 };
export const DRAG = 0.5; // 1/s, na horizontal
export const netH = (x: number) => COURT.NET + (COURT.POST - COURT.NET) * Math.min(1, Math.abs(x) / 5.03);

/** e: quique vertical · fr: velocidade mantida no quique · kick: quanto o topspin salta · bad: irregularidade · acc/dec: aderência dos pés */
export interface SurfPhys { e: number; fr: number; kick: number; skid: number; bad: number; acc: number; dec: number; vmax: number }
export const PHYS: Record<Surf, SurfPhys> = {
  H: { e: 0.69, fr: 0.72, kick: 0.12, skid: 0.05, bad: 0.012, acc: 8.4, dec: 14, vmax: 1 },
  C: { e: 0.73, fr: 0.57, kick: 0.17, skid: 0.0, bad: 0.025, acc: 8.8, dec: 8, vmax: 0.98 },
  G: { e: 0.57, fr: 0.78, kick: 0.04, skid: 0.13, bad: 0.055, acc: 7.4, dec: 8.5, vmax: 0.97 },
  I: { e: 0.65, fr: 0.74, kick: 0.09, skid: 0.07, bad: 0.006, acc: 8.4, dec: 14, vmax: 1 },
};

export interface Ball { x: number; y: number; z: number; vx: number; vy: number; vz: number; spin: number; cx: number }
export const gravity = (spin: number) => 9.81 + spin * (spin > 0 ? 7.5 : 4.5);

export function stepBall(b: Ball, dt: number) {
  const d = Math.exp(-DRAG * dt), k = (1 - d) / DRAG, G = gravity(b.spin);
  b.x += b.vx * k + 0.5 * b.cx * dt * dt; b.y += b.vy * k; b.z += b.vz * dt - 0.5 * G * dt * dt;
  b.vx = b.vx * d + b.cx * dt; b.vy *= d; b.vz -= G * dt;
}
export function bounce(b: Ball, s: SurfPhys, speed: number, rnd: () => number) {
  b.z = 0.001; const top = Math.max(0, b.spin), sl = Math.max(0, -b.spin);
  const jit = () => 1 + (rnd() + rnd() - 1) * s.bad;
  b.vz = -b.vz * s.e * (1 + s.kick * top) * (1 - 0.3 * sl) * jit();
  const f = Math.min(0.94, (s.fr + speed * 0.25) * (1 + 0.1 * top) + s.skid * sl) * jit();
  b.vx = b.vx * f + (rnd() - 0.5) * s.bad * 6; b.vy *= f; b.spin *= 0.35; b.cx *= 0.4;
}

/**
 * Velocidade inicial para cair em (tx, ty) saindo de b com rapidez horizontal v e efeito spin.
 * Reduz v até passar a rede com a folga pedida.
 */
export function solve(b: { x: number; y: number; z: number }, tx: number, ty: number, v: number, spin: number, clear: number, cx = 0) {
  const G = gravity(spin); let best = null as null | { vx: number; vy: number; vz: number; T: number; v: number };
  for (let i = 0; i < 40; i++) {
    const dx0 = tx - b.x, dy = ty - b.y; let dist = Math.hypot(dx0, dy), arg = 1 - (DRAG * dist) / v;
    if (arg < 0.12) { v = (DRAG * dist) / 0.86; arg = 0.14; }
    const T = -Math.log(arg) / DRAG, dx = dx0 - 0.5 * cx * T * T; dist = Math.hypot(dx, dy);
    const k = (1 - Math.exp(-DRAG * T)) / DRAG, vz = (0.5 * G * T * T - b.z) / T;
    best = { vx: dx / k, vy: dy / k, vz, T, v };
    if (b.y * ty >= 0) return best;
    const fr = b.y / (b.y - ty), tn = -Math.log(1 - fr * (1 - Math.exp(-DRAG * T))) / DRAG, zn = b.z + vz * tn - 0.5 * G * tn * tn;
    if (zn - netH(b.x + dx * fr) >= clear) return best;
    v *= 0.965;
  }
  return best!;
}
