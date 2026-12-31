import type { Rng } from './rng';

/** posições dos cabeças: 1 no topo, 2 na base, 3-4 sorteados nos quartos livres, 5-8 nos oitavos livres... */
export function seedSlots(n: number, seeds: number, rng: Rng): number[] {
  const out = [0, n - 1];
  for (let size = n / 4; out.length < seeds && size >= 2; size /= 2) {
    const grp: number[] = [];
    for (let i = 0; i < n / size; i++) {
      if (out.some((o) => Math.floor(o / size) === i)) continue;
      const upper = i < n / size / 2, top = size === n / 4 ? upper : !upper;
      grp.push(top ? i * size : i * size + size - 1);
    }
    out.push(...rng.shuffle(grp));
  }
  return out.slice(0, seeds);
}

/** Monta a chave. entrants em ordem de força (ranking). -1 = bye, dado aos melhores cabeças. */
export function makeDraw(entrants: number[], slots: number, seeds: number, rng: Rng): number[] {
  const d: number[] = Array(slots).fill(-2), pos = seedSlots(slots, seeds, rng), byes = slots - entrants.length;
  const ns = Math.min(seeds, entrants.length);
  for (let i = 0; i < ns; i++) d[pos[i]] = entrants[i];
  let b = byes; for (let i = 0; i < ns && b > 0; i++, b--) d[pos[i] ^ 1] = -1;
  const free: number[] = []; for (let i = 0; i < slots; i++) if (d[i] === -2) free.push(i);
  // byes extras (chave incompleta): espalha sem criar bye x bye
  rng.shuffle(free); if (b > 0) { const pick = free.filter((i) => i % 2 === 0).slice(0, b); for (const i of pick) { d[i] = -1; b--; } }
  const rest = rng.shuffle(entrants.slice(ns)); let k = 0;
  for (const i of free) if (d[i] === -2) d[i] = k < rest.length ? rest[k++] : -1;
  return d;
}

/** Qualifying: `sections` mini-chaves de tamanho igual, um cabeça no topo de cada e outro na base. */
export function makeQualy(entrants: number[], sections: number, rounds: number, rng: Rng): number[] {
  const sz = 2 ** rounds, d: number[] = Array(sections * sz).fill(-2);
  const top = entrants.slice(0, sections), low = rng.shuffle(entrants.slice(sections, sections * 2)), rest = rng.shuffle(entrants.slice(sections * 2));
  top.forEach((p, i) => (d[i * sz] = p)); low.forEach((p, i) => (d[i * sz + sz - 1] = p));
  let byes = sections * sz - entrants.length;
  for (let i = 0; i < sections && byes > 0; i++, byes--) if (d[i * sz + 1] === -2) d[i * sz + 1] = -1;
  for (let i = 0; i < sections && byes > 0; i++) { const j = i * sz + sz - 2; if (d[j] === -2) { d[j] = -1; byes--; } }
  for (let i = 0; i < d.length; i++) if (d[i] === -2) d[i] = rest.length ? rest.pop()! : -1;
  return d;
}
