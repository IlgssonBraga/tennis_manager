// Percurso no Chrome instalado. Uso: node scripts/e2e.mjs <pasta-de-capturas> [desk|mob]
import puppeteer from 'puppeteer-core'; import fs from 'node:fs'; import { preview } from 'vite';
const out = process.argv[2] ?? 'shots', kind = process.argv[3] ?? 'desk'; fs.mkdirSync(out, { recursive: true });
const srv = await preview({ preview: { port: 4179 + (kind === 'mob' ? 1 : 0) } }), url = srv.resolvedUrls.local[0];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--mute-audio'] }), p = await b.newPage(); const errs = [];
p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(String(e)));
await p.setViewport(kind === 'mob' ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 1920, height: 1080 });
let i = 0; const shot = async (n) => p.screenshot({ path: `${out}/${kind}-${String(++i).padStart(2, '0')}-${n}.png` }), zz = (t) => new Promise((r) => setTimeout(r, t));
const click = async (t, sel = 'button') => { const ok = await p.evaluate((t, sel) => { const e = [...document.querySelectorAll(sel)].filter((x) => x.offsetParent && !x.disabled).find((x) => x.textContent.trim().startsWith(t)); e?.click(); return !!e; }, t, sel); if (!ok) throw new Error('sem botão ' + t); await zz(180); };
const over = async (n) => { const o = await p.evaluate(() => { const m = document.querySelector('main') ?? document.querySelector('.mk') ?? document.body; return m.scrollWidth - m.clientWidth; }); if (o > 1) errs.push(`rolagem horizontal em ${n}: ${o}px`); };
try {
  await p.goto(url); await zz(700); await shot('titulo'); await click('Nova carreira'); await shot('criar'); await over('criar'); await click('Começar carreira'); await p.waitForSelector('main', { timeout: 60000 }); await zz(300); await shot('inicio'); await over('inicio');
  const tab = async (t) => { if (kind === 'mob' && !['Início', 'Calendário', 'Ranking', 'Treino'].includes(t)) { await click('Mais'); } await click(t); await zz(150); };
  for (const t of ['Calendário', 'Ranking', 'Treino', 'Comissão', 'Finanças', 'Perfil', 'Ajustes']) { await tab(t); await shot(t.toLowerCase()); await over(t); }
  await tab('Ranking'); await p.evaluate(() => document.querySelector('tr.cl').click()); await zz(200); await shot('jogador'); await click('Fechar');
  await tab('Início'); await click('Treinar'); await zz(400); await shot('relatorio'); await click('Próxima semana');
  await click('Jogar'); await zz(500); await shot('torneio'); await over('torneio'); await click('Jogar a partida'); await zz(900); await shot('partida-pre');
  // joga com um "humano" automático pelos mesmos comandos do teclado/engine
  await p.evaluate(() => { const q = window.__qualy; window.__bot = setInterval(() => { const m = q.m, e = m.e, a = e.act[0], i = e.input; if (m.view !== 'court') return; if (e.phase === 'pre' && m.sc.server === 0) { i.shot = 'flat'; i.held = true; } else if (e.phase === 'toss' && m.sc.server === 0) { if (e.meter > 0.76) { i.held = false; i.shot = null; } } else if (e.phase === 'live' && e.last === 1) { const g = e.intercept(0); if (!g) return; const dx = g.x - a.x, dy = g.y - a.y, d = Math.hypot(dx, dy); if (d < 1.2) { i.held = true; i.shot = 'top'; i.mx = a.x > 0 ? -0.8 : 0.8; i.my = 0.4; } else { i.held = false; i.shot = null; i.mx = dx / d; i.my = dy / d; } } else { i.held = false; i.shot = null; i.mx = Math.abs(a.x) > 0.4 ? -Math.sign(a.x) : 0; i.my = a.y < -13 ? 0.6 : a.y > -12 ? -0.6 : 0; } }, 8); });
  await zz(4200); await shot('partida-1'); await zz(2300); await shot('partida-2'); await zz(3100); await shot('partida-3');
  const perf = await p.evaluate(() => new Promise((r) => { let n = 0, t0 = performance.now(), mx = 0, l = t0; const f = (t) => { mx = Math.max(mx, t - l); l = t; if (++n < 180) requestAnimationFrame(f); else r({ fps: Math.round((n * 1000) / (t - t0)), pior: Math.round(mx) }); }; requestAnimationFrame(f); })); console.log('fps', perf);
  const cdp = await p.createCDPSession(); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); console.log('fps cpu/4', await p.evaluate(() => new Promise((r) => { let n = 0, t0 = performance.now(); const f = (t) => { if (++n < 180) requestAnimationFrame(f); else r(Math.round((n * 1000) / (t - t0))); }; requestAnimationFrame(f); }))); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const H = await p.evaluate(() => window.__qualy.m.hist.join('')); console.log('pontos jogados', H);
  await click('Pausa'); await shot('pausa'); await click('Simular o resto'); await zz(1500); await shot('ao-vivo'); await click('Ir para o resultado'); await zz(300); await shot('resultado'); await click('Continuar'); await zz(400); await shot('torneio-2');
  for (let k = 0; k < 12; k++) { const s = await p.evaluate(() => [...document.querySelectorAll('button')].some((x) => x.textContent === 'Fechar a semana')); if (s) break; await click('Simular ao vivo'); await click('Ir para o resultado'); await click('Continuar'); await zz(150); } await shot('fim-torneio');
  const t0 = Date.now(); await click('Fechar a semana'); console.log('fechar semana ms', Date.now() - t0 - 180); await zz(300); await shot('relatorio-2'); await click('Próxima semana'); await zz(500);
  const before = await p.evaluate(() => document.querySelector('.bar').textContent); await p.reload(); await zz(700); await click('Continuar'); await zz(300); const after = await p.evaluate(() => document.querySelector('.bar').textContent); console.log('save confere', before === after, after);
} catch (e) { errs.push('PERCURSO: ' + e.message); await shot('erro'); }
console.log('erros', errs); await b.close(); await srv.close(); process.exit(errs.length ? 1 : 0);
