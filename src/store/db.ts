import type { World } from '../core/season';
export const SCHEMA = 1;
export interface Slot { n: number; name: string; nat: string; W: number; rank: number; at: number; face: number; look: string }
let dbp: Promise<IDBDatabase> | null = null;
const open = () => (dbp ??= new Promise((ok, no) => { const r = indexedDB.open('qualy', 1); r.onupgradeneeded = () => { r.result.createObjectStore('world'); r.result.createObjectStore('meta'); }; r.onsuccess = () => ok(r.result); r.onerror = () => { dbp = null; no(r.error); }; }));
const run = async <T>(st: string[], mode: IDBTransactionMode, f: (t: IDBTransaction) => IDBRequest<T> | void) => { const d = await open(); return new Promise<T>((ok, no) => { const t = d.transaction(st, mode); const q = f(t); t.oncomplete = () => ok(q ? q.result : (undefined as T)); t.onerror = () => no(t.error); }); };
export async function saveWorld(n: number, w: World) {
  const p = w.players.find((x) => x.id === w.me)!; const m: Slot = { n, name: `${p.first} ${p.last}`, nat: p.nat, W: w.W, rank: p.pts ? p.rank : 0, at: Date.now(), face: p.face, look: p.look };
  await run(['world', 'meta'], 'readwrite', (t) => { t.objectStore('world').put(w, n); t.objectStore('meta').put(m, n); });
}
export const loadWorld = (n: number) => run<World | undefined>(['world'], 'readonly', (t) => t.objectStore('world').get(n));
export const slots = () => run<Slot[]>(['meta'], 'readonly', (t) => t.objectStore('meta').getAll());
export const erase = (n: number) => run(['world', 'meta'], 'readwrite', (t) => { t.objectStore('world').delete(n); t.objectStore('meta').delete(n); });
export function exportFile(w: World) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ qualy: SCHEMA, world: w })], { type: 'application/json' })); a.download = `qualy-semana-${w.W + 1}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
export async function parseFile(f: File): Promise<World> { const j = JSON.parse(await f.text()); if (j?.qualy !== SCHEMA || !Array.isArray(j.world?.players) || j.world.me < 0 || !j.world.user) throw new Error('Arquivo de carreira inválido ou de outra versão.'); return j.world; }
