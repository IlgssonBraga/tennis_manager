// Gera src/data/calendarData.ts a partir da extração (JSON) das páginas de calendário. Uso: node scripts/gen-calendar.mjs ext.json
import fs from 'node:fs';
const e = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const nat = {}; for (const l of fs.readFileSync('src/data/nations.ts', 'utf8').matchAll(/^([A-Z]{3})\|[^|]*\|([^|]*)\|/gm)) nat[l[2]] = l[1];
Object.assign(nat, { Turkiye: 'TUR', 'Türkiye': 'TUR', Czechia: 'CZE' });
const PT = { 'Hong Kong': 'Hong Kong', Bucharest: 'Bucareste', Marrakech: 'Marrakech', 'Roquebrune-Cap-Martin': 'Monte Carlo', 'Miami Gardens': 'Miami', Mason: 'Cincinnati', Munich: 'Munique', Madrid: 'Madri', Rome: 'Roma', Hamburg: 'Hamburgo', Geneva: 'Genebra', London: 'Londres', 'Santa Ponsa': 'Maiorca', 'Washington, D.C.': 'Washington', 'New York City': 'Nova York', Tokyo: 'Tóquio', Beijing: 'Pequim', Shanghai: 'Xangai', Stockholm: 'Estocolmo', Basel: 'Basileia', Vienna: 'Viena', Nanterre: 'Paris', Brussels: 'Bruxelas', Turin: 'Turim', Barcelona: 'Barcelona', Rotterdam: 'Roterdã', Seville: 'Sevilha', Naples: 'Nápoles', Genoa: 'Gênova', Milan: 'Milão', Florence: 'Florença', Prague: 'Praga', Warsaw: 'Varsóvia', Lisbon: 'Lisboa', Athens: 'Atenas', Heraklion: 'Heraclião', Zagreb: 'Zagreb', Belgrade: 'Belgrado', Singapore: 'Singapura', Dublin: 'Dublin', 'New Delhi': 'Nova Délhi', Bangkok: 'Bangcoc', Cairo: 'Cairo', Casablanca: 'Casablanca', Tunis: 'Túnis', 'San Diego': 'San Diego', Helsinki: 'Helsinque', Bratislava: 'Bratislava', Islamabad: 'Islamabad', 'Mexico City': 'Cidade do México', 'Cap Cana': 'Cap Cana', Nice: 'Nice', Bogotá: 'Bogotá', Sofia: 'Sófia', Copenhagen: 'Copenhague', Marrakesh: 'Marrakech', Quito: 'Quito', Busan: 'Busan', Algiers: 'Argel', Cologne: 'Colônia', Nuremberg: 'Nuremberg' };
const surf = (s) => { const i = s.includes('(i)'); return s.startsWith('Clay') ? 'C' : s.startsWith('Grass') ? 'G' : s.startsWith('Carpet') || i ? 'I' : 'H'; };
const place = (p) => { const k = p.lastIndexOf(', '); let c = k < 0 ? p : p.slice(0, k), n = k < 0 ? p : p.slice(k + 2); return [PT[c] ?? c, nat[n] ?? (console.warn('sem país', p), 'USA')]; };
const rows = [];
for (const t of e.tour) {
  const cat = t[4] === 'Grand Slam' ? 'GS' : t[4]?.startsWith('ATP') ? t[4].replace('ATP ', '').replace('Masters ', '') : null;
  if (!cat || !/\d+S/.test(t[5] ?? '')) continue;
  let [w, len] = t; let draw = +t[5].match(/(\d+)S/)[1];
  const [c, n] = place(t[3]);
  if (t[2] === 'Canadian Open') len = 1; // as duas chaves de 12 dias se sobrepõem na semana 32; o jogo resolve por semanas
  rows.push([w, len, cat, surf(t[5]), draw, c, n]);
}
rows.push([49, 1, 'NextGen', 'I', 8, 'Reggio Calabria', 'ITA']);
for (const [w, cat, draw, p, s] of e.ch) rows.push([Math.floor(w), 1, 'CH' + cat, surf(s), 32, ...place(p)]);
for (const [w, cat, p, s] of e.itf) rows.push([Math.floor(w), 1, cat, surf(s), 32, ...place(p)]);
const good = rows.filter((r) => r[0] >= 0 && r[0] < 52).sort((a, b) => a[0] - b[0]);
const count = {}, seen = {};
for (const r of good) { const k = r[2] + r[5]; count[k] = (count[k] ?? 0) + 1; }
for (const r of good) { const k = r[2] + r[5]; seen[k] = (seen[k] ?? 0) + 1; if (count[k] > 1 && !/^(GS|1000|500|250)$/.test(r[2])) r[5] += ' ' + seen[k]; }
// pesos de nacionalidade: bandeiras contadas nas páginas de resultados de 2026, + Rússia/Belarus (publicadas sem bandeira)
const w = {}; const codes = new Set(Object.values(nat));
for (const k of ['tour', 'ch', 'itf']) { const f = e.flags[k]; const tot = Object.values(f).reduce((a, b) => a + b, 0); f.RUS = Math.round(tot * .055); f.BLR = Math.round(tot * .006); w[k] = Object.entries(f).filter(([c]) => codes.has(c)).map(([c, n]) => `${c}${Math.max(1, Math.round((n / tot) * 2000))}`).join(' '); }
fs.writeFileSync('src/data/calendarData.ts', `// Gerado por scripts/gen-calendar.mjs. Fontes: Wikipedia "2027 ATP Tour", "2026 ATP Challenger Tour" e "2026 ITF Men's World Tennis Tour".
// Challenger e ITF usam o calendário de 2026 projetado na mesma semana de 2027.
// semana|duração|categoria|piso|chave|cidade|país
export const CALENDAR_RAW = ${'`'}${good.map((r) => r.join('|')).join('\n')}${'`'};
export const NATION_WEIGHTS = ${JSON.stringify(w, null, 1)};
`);
const by = {}; for (const r of good) by[r[2]] = (by[r[2]] ?? 0) + 1; console.log(by, good.length, fs.statSync('src/data/calendarData.ts').size);
const pw = Array(52).fill(0); for (const r of good) pw[r[0]]++; console.log(pw.join(' '));
