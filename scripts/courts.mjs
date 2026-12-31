// Capturas de quadras: node scripts/courts.mjs <pasta>
import puppeteer from 'puppeteer-core'; import { preview } from 'vite'; const out = process.argv[2]; const srv = await preview({ preview: { port: 4190 } });
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--mute-audio'] }), p = await b.newPage(), zz = (t) => new Promise((r) => setTimeout(r, t)); p.on('pageerror', (e) => console.log('ERRO', String(e)));
await p.setViewport({ width: 1280, height: 720 }); await p.goto(srv.resolvedUrls.local[0]); await zz(500); const click = async (t) => { await p.evaluate((t) => [...document.querySelectorAll('button')].find((x) => x.offsetParent && x.textContent.trim().startsWith(t)).click(), t); await zz(200); };
await click('Nova carreira'); await click('Começar carreira'); await p.waitForSelector('main'); await click('Jogar'); await zz(200);
for (const [w, city, n] of [[25, 'Londres', 'grama'], [45, 'Turim', 'indoor'], [20, 'Paris', 'saibro'], [2, 'Melbourne', 'dura'], [0, 'CH', 'challenger']]) {
  await p.evaluate(async (w, city) => { const G = window.__G, raw = window.__EV; const e = raw.findIndex((x) => x.w === w && (city === 'CH' ? x.cat.startsWith('CH') : x.city === city && !x.cat.startsWith('M'))); G.w.live.ev = e; }, w, city);
  await click('Jogar a partida'); await p.evaluate(() => { const m = window.__qualy.m; m.e.act[0].human = false; }); await zz(n === 'saibro' ? 5200 : 4300); await p.screenshot({ path: `${out}/q-${n}.png` }); await p.evaluate(() => { window.__G.match = false; }); await click('Pausa'); await click('Voltar ao jogo'); await p.evaluate(() => [...document.querySelectorAll('.nav button.t')].find((x) => x.textContent.startsWith('Torneio')).click()); await zz(200);
}
await b.close(); await srv.close(); process.exit(0);
