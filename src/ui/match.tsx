import { useEffect, useRef, useState } from 'preact/hooks';
import { cityOf, EVENTS, isITF, isTour, roundOf } from '../data/events';
import { matchBonus } from '../core/career';
import { report, tire } from '../core/flow';
import { pointProb, rate, type Rating, type Tactic } from '../core/matchSim';
import { Rng } from '../core/rng';
import { F_BO3, Score, type Side } from '../core/rules';
import { formatOf } from '../core/tournament';
import { type Ev, fullName, type Player } from '../core/types';
import { kitOf } from '../face/face';
import { sfx, wake } from '../match/audio';
import { Engine, type Shot, type Why } from '../match/engine';
import { Renderer } from '../match/render';
import { commit, G, me as meP } from './game';
import { Face, Seg } from './parts';
import { by, Compare } from './screens';

type Mode = 'play' | 'key' | 'sim';
const KEYS: Record<string, Shot> = { KeyJ: 'top', KeyZ: 'top', Space: 'top', KeyK: 'flat', KeyX: 'flat', KeyL: 'slice', KeyC: 'slice', KeyI: 'lob', KeyV: 'lob', KeyU: 'drop', KeyB: 'drop' };
const DIRS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1] };
const BT: [Shot, string, number, number, number][] = [['top', 'Topspin', 92, 0, 0], ['flat', 'Reto', 74, 102, 0], ['slice', 'Slice', 74, 6, 102], ['lob', 'Lob', 58, 88, 86], ['drop', 'Curta', 58, 154, 80]]; // botão, rótulo, tamanho, direita, baixo
const KEYTXT = { break: 'Break point', set: 'Set point', match: 'Match point', '': '' };
const TAC: [Tactic, string, string][] = [['normal', 'Plano normal', 'Seu jogo de sempre'], ['ataque', 'Atacar', 'Bom na grama e no indoor com forehand forte'], ['solido', 'Ser sólido', 'Bom no saibro com pernas e fôlego'], ['rede', 'Subir à rede', 'Bom na grama, contra backhand fraco'], ['backhand', 'Bater no backhand', 'Bom se o backhand dele é bem pior']];

class Game {
  sc: Score; e: Engine; R: [Rating, Rating]; hist: Side[] = []; mode: Mode; view: 'court' | 'panel' = 'court'; tactic: Tactic = 'normal'; speed = 1; acc = 0; wait = 0; paused = false; call: { t: string; s?: string; n?: boolean } | null = null; callT = 0; net = false; over = false; rng = new Rng((Math.random() * 2 ** 31) | 0); simStats = { aces: [0, 0], df: [0, 0] };
  constructor(public a: Player, public b: Player, public ev: Ev) {
    const u = G.w!.user!, bo = matchBonus(u, a); this.mode = u.mode; this.sc = new Score(G.practice ? F_BO3 : formatOf(G.w!.live!), this.rng.chance(0.5) ? 0 : 1); this.R = [rate(a, ev.surf, bo), rate(b, ev.surf)];
    this.e = new Engine(a, b, ev.surf, ev.speed, this.rng, [true, false], u.diff, [bo, null]); this.enter();
  }
  /** decide onde o próximo ponto acontece */
  enter() { const k = this.sc.key(); if (this.mode === 'play' || (this.mode === 'key' && k)) { if (this.view === 'panel' && k) this.say(KEYTXT[k], 1.2); this.view = 'court'; this.e.reset(this.sc.server, this.sc.court); } else { this.view = 'panel'; this.wait = 0.5; } }
  say(t: string, d = 1.1, s?: string, n?: boolean) { this.call = { t, s, n }; this.callT = d; }
  setMode(m: Mode) { this.mode = m; G.w!.user!.mode = m; if (m === 'sim' || this.view === 'panel' || this.e.phase === 'pre') this.enter(); }
  award(w: Side) {
    const prevSrv = this.sc.server, r = this.sc.point(w); this.hist.push(w);
    if (r === 'match') { this.over = true; this.view = 'panel'; return; }
    if (r === 'set') this.say(`Set ${w === 0 ? 'seu' : 'de ' + this.b.last}`, 1.6, this.sc.text(), w === 1); else if (r === 'game' && w !== prevSrv) this.say('Quebra', 1.3, w === 0 ? 'Você quebrou o saque' : `${this.b.last} quebrou`, w === 1);
    const k = this.sc.key(); if (r === 'point' && k && this.view === 'court') this.say(KEYTXT[k], 1.1, undefined, !((k === 'match' && this.sc.matchPoint(0)) || (k === 'set' && this.sc.setPoint(0)) || (k === 'break' && this.sc.server === 1))); this.enter();
  }
  simPoint() { const s = this.sc.server, p = pointProb(this.sc, this.R, this.ev.surf, this.ev.speed, this.tactic, this.a, this.b), won = this.rng.chance(p) ? s : ((1 - s) as Side); if (won === s && this.rng.chance([0.02, 0.09, 0.16][this.ev.surf === 'C' ? 0 : this.ev.surf === 'H' ? 1 : 2] * (s ? this.b : this.a).a[0] / 80)) this.simStats.aces[s]++; else if (won !== s && this.rng.chance(0.08)) this.simStats.df[s]++; this.award(won); }
  tick(dt: number, ren: Renderer, tier: number) {
    if (this.callT > 0 && (this.callT -= dt) <= 0) this.call = null; if (this.paused || this.over) return;
    if (this.view === 'panel') { this.wait -= dt; if (this.wait > 0) return; this.acc += dt; const step = this.mode === 'key' ? 0.045 : [0.42, 0.42, 0.09][this.speed]; let n = 0; while (this.acc > step && !this.over && this.view === 'panel' && n++ < 8) { this.acc -= step; this.simPoint(); } if (n >= 8) this.acc = 0; return; }
    const e = this.e; e.update(dt);
    for (const v of e.events.splice(0)) {
      if (v.k === 'hit') { sfx.hit(v.v, v.shot === 'slice' || v.shot === 'drop'); this.net = false; if (v.shot === 'serve') { this.kmh = Math.round(v.v * 3.6); } }
      else if (v.k === 'bounce') { sfx.bounce(this.ev.surf); ren.onBounce(v.x, v.y, v.in, e.ball.vy); } else if (v.k === 'net') { sfx.net(); this.net = true; }
      else if (v.k === 'fault' && !v.double) this.say('Falta', 0.8, 'Segundo saque', true);
      else if (v.k === 'point') { const T: Record<Why, string> = { ace: 'Ace', winner: 'Vencedora', erro: this.net ? 'Rede' : 'Fora', 'forçado': this.net ? 'Rede' : 'Fora', dupla: 'Dupla falta' }; this.say(T[v.why], 1.2, v.why === 'ace' ? `${this.kmh} km/h` : undefined, v.w === 1); sfx.crowd(tier, v.why === 'ace' || v.why === 'winner' || e.shots > 9 || !!this.sc.key()); }
    }
    if (e.phase === 'dead') { if (e.winner < 0) { if (e.t > 0.75) e.reset(this.sc.server, this.sc.court, true); } else if (e.t > 1.25) this.award(e.winner as Side); }
  }
  kmh = 0;
}

export function MatchView() {
  const w = G.w!, u = w.user!, pr = G.practice, l = pr ? null : w.live!, ev: Ev = pr ? { id: -1, w: 0, len: 1, cat: 'M15', surf: pr.surf, draw: 32, city: 'Treino', nat: 'BRA', mand: false, speed: 0 } : EVENTS[l!.ev], cv = useRef<HTMLCanvasElement>(null), pad = useRef<HTMLDivElement>(null), g = useRef<Game | null>(null), [, re] = useState(0), [touch, setT] = useState(() => matchMedia('(pointer:coarse)').matches), [stick, setS] = useState<null | { x: number; y: number; dx: number; dy: number }>(null), [down, setD] = useState<Shot | null>(null), [quit, setQ] = useState(false);
  if (!g.current) g.current = new Game(meP(), by(pr ? pr.opp : l!.pending!.opp)!, ev); const m = g.current, tier: 0 | 1 | 2 = isITF(ev.cat) ? 0 : isTour(ev.cat) ? 2 : 1;
  useEffect(() => {
    const kA = kitOf(m.a.face, m.a.look, u.faceOpt), kB = kitOf(m.b.face, m.b.look); if (kA.shirt === kB.shirt) kB.shirt = kA.shirt === '#e9e7df' ? '#20252a' : '#e9e7df'; if (ev.cat === 'GS' && ev.surf === 'G') { kA.shirt = kB.shirt = '#f4f4ef'; kA.shorts = kB.shorts = '#f4f4ef'; }
    const ren = new Renderer(cv.current!, ev.surf, cityOf(ev), tier, [kA, kB]); (window as any).__qualy = { m, ren }; ren.resize(); document.fonts?.ready.then(() => ren.resize()); const ro = new ResizeObserver(() => ren.resize()); ro.observe(cv.current!);
    if (matchMedia('(pointer:coarse)').matches) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
    const inp = m.e.input, keys = new Set<string>(), sync = () => { let x = 0, y = 0; for (const k of keys) if (DIRS[k]) { x += DIRS[k][0]; y += DIRS[k][1]; } inp.mx = Math.max(-1, Math.min(1, x)); inp.my = Math.max(-1, Math.min(1, y)); const s = [...keys].reverse().find((k) => KEYS[k]); inp.shot = s ? KEYS[s] : null; inp.held = !!s; };
    const kd = (e: KeyboardEvent) => { if (e.metaKey || e.ctrlKey || e.altKey) return; wake(); if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat && m.view === 'court') { m.paused = !m.paused; setQ(false); re((v) => v + 1); } return; } if (e.code === 'KeyF' && !e.repeat) { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); return; } if (m.view !== 'court' || m.paused) return; if (DIRS[e.code] || KEYS[e.code]) { e.preventDefault(); if (!e.repeat) { keys.add(e.code); sync(); } } };
    const ku = (e: KeyboardEvent) => { if (keys.delete(e.code)) sync(); }, clear = () => { keys.clear(); sync(); if (document.hidden && m.view === 'court') { m.paused = true; re((v) => v + 1); } };
    const td = (e: PointerEvent) => { wake(); if (e.pointerType === 'touch') setT(true); };
    addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('blur', clear); document.addEventListener('visibilitychange', clear); addEventListener('pointerdown', td);
    let raf = 0, last = performance.now(), sig = ''; const loop = (t: number) => { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (t - last) / 1000); last = t; m.tick(dt, ren, tier); if (m.view === 'court' && ren.w) ren.draw(m.e, m.paused ? 0 : dt); const s = `${m.hist.length}|${m.view}|${m.call?.t}|${m.call?.s}|${m.over}|${m.e.phase === 'pre'}|${m.e.second}|${m.mode}`; if (s !== sig) { sig = s; re((v) => v + 1); } }; raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('blur', clear); document.removeEventListener('visibilitychange', clear); removeEventListener('pointerdown', td); if (document.fullscreenElement && matchMedia('(pointer:coarse)').matches) document.exitFullscreen().catch(() => {}); };
  }, []);
  const sc = m.sc, pt = sc.labels(), k = sc.key(), inp = m.e.input, names = [m.a, m.b];
  const finish = (ret = false) => { if (pr) { G.practice = null; commit(); return; } const s = ret ? `${sc.text()}${sc.text() ? ' ' : ''}${sc.g[0]}-${sc.g[1]} ab.` : sc.text(), games = sc.sets.reduce((a, x) => a + x[0] + x[1], 0) + sc.g[0] + sc.g[1]; tire(m.a, games, ev.surf === 'C'); report(w, !ret && sc.winner === 0, s); G.match = false; commit(); };
  const joy = { onPointerDown: (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; el.setPointerCapture(e.pointerId); const r = el.getBoundingClientRect(); setS({ x: e.clientX - r.left, y: e.clientY - r.top, dx: 0, dy: 0 }); }, onPointerMove: (e: PointerEvent) => { if (!stick) return; const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); let dx = (e.clientX - r.left - stick.x) / 46, dy = (e.clientY - r.top - stick.y) / 46; const n = Math.hypot(dx, dy); if (n > 1) { dx /= n; dy /= n; } inp.mx = n < 0.18 ? 0 : dx; inp.my = n < 0.18 ? 0 : -dy; setS({ ...stick, dx, dy }); }, onPointerUp: () => { inp.mx = inp.my = 0; setS(null); }, onPointerCancel: () => { inp.mx = inp.my = 0; setS(null); } };
  const Row = ({ s }: { s: Side }) => <div class="l"><span class={`srv ${sc.server === s ? 'on' : ''}`} /><span class="n">{names[s].last}</span><span class="s">{sc.sets.map((x) => <span class={x[s] > x[1 - s] ? 'c' : ''}>{x[s]}</span>)}<span class="c">{sc.g[s]}</span><span class="p">{pt[s]}</span></span></div>;
  const st = m.e.stats, played = m.e.rallies.length > 0, hint = m.view === 'court' && m.e.phase === 'pre' && sc.server === 0 && !m.call ? (touch ? 'Segure um golpe e solte na faixa amarela' : 'Segure J, K ou L e solte na faixa amarela. Setas miram.') : m.view === 'court' && m.hist.length < 5 && sc.server !== 0 && m.e.phase === 'pre' && !m.call ? (touch ? 'Aproxime-se da bola, segure o golpe e mire com o direcional' : 'Corra até a bola, segure J e mire com as setas') : '';
  let run = 0; const mom = m.hist.slice(-90).map((x) => (run = run * 0.86 + (x === 0 ? 1 : -1) * 0.14, run));
  return <div class="mt" onContextMenu={(e) => e.preventDefault()}><canvas ref={cv} aria-label="Quadra" />
    {m.view === 'court' && <><div class="sbd"><Row s={0} /><Row s={1} />{k && <div class="k">{KEYTXT[k]}</div>}</div>
      <div class="tr"><button onClick={() => { m.paused = true; setQ(false); re((v) => v + 1); }}>Pausa</button></div>
      {m.call && <div class={`call ${m.call.n ? 'n' : ''}`} role="status">{m.call.t}{m.call.s && <small>{m.call.s}</small>}</div>}
      {touch && <><div class="pad" ref={pad} {...joy}>{stick && <div class="stick" style={`left:${stick.x}px;top:${stick.y}px`}><i style={`transform:translate(${stick.dx * 40}px,${stick.dy * 40}px)`} /></div>}</div><div class="sbt">{BT.map(([s, n, z, r, b]) => <button type="button" aria-label={n} class={down === s ? 'on' : ''} style={`width:${z}px;height:${z}px;right:${r}px;bottom:${b}px`} onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); wake(); inp.shot = s; inp.held = true; setD(s); }} onPointerUp={() => { inp.shot = null; inp.held = false; setD(null); }} onPointerCancel={() => { inp.shot = null; inp.held = false; setD(null); }}>{n}</button>)}</div></>}
      {hint && <div class="hint" style={touch ? 'bottom:auto;top:calc(86px + var(--st))' : ''}>{hint}</div>}</>}
    {m.paused && m.view === 'court' && <div class="ov"><div class="md stk"><h1>Pausa</h1><button class="btn y w" onClick={() => { m.paused = false; re((v) => v + 1); }}>Voltar ao jogo</button><button class="btn w" onClick={() => { m.paused = false; m.setMode(m.mode === 'key' ? 'play' : 'key'); re((v) => v + 1); }}>{m.mode === 'key' ? 'Jogar todos os pontos' : 'Jogar só pontos decisivos'}</button><button class="btn o w" onClick={() => { m.paused = false; m.setMode('sim'); re((v) => v + 1); }}>Simular o resto</button>{quit ? <button class="btn o w bad" onClick={() => finish(true)}>Confirmar desistência (derrota)</button> : <button class="btn o w" onClick={() => (pr ? finish() : setQ(true))}>{pr ? 'Encerrar o treino' : 'Desistir da partida'}</button>}<p class="sm mut">{touch ? 'Arraste à esquerda para mover e mirar. Segure um golpe antes da bola chegar para bater mais forte.' : 'Setas ou WASD movem e miram. J topspin, K reto, L slice, I lob, U curta. Segure antes da bola chegar para bater mais forte.'}</p></div></div>}
    {m.view === 'panel' && <div class="pan"><div class="in"><div class="row sb wrap"><div class="row"><span class={`tag S-${ev.surf}`}>{cityOf(ev)}</span><span>{l ? l.pending?.label ?? roundOf(ev, l.pending?.code ?? 5) : 'Jogo-treino'}</span></div>{k && !m.over && <span class="tag" style="background:var(--bad)">{KEYTXT[k]}</span>}</div>
      <table class="big"><tbody>{([0, 1] as Side[]).map((s) => <tr><td style="width:62px"><Face p={names[s]} size={48} /></td><td>{names[s].last}{!m.over && sc.server === s ? <span class="dot" style="margin-left:10px;border-radius:50%;border:2px solid" /> : null}</td>{sc.sets.map((x) => <td class="g" style={x[s] < x[1 - s] ? 'color:var(--mut)' : ''}>{x[s]}</td>)}{!m.over && <><td class="g">{sc.g[s]}</td><td class="p">{pt[s]}</td></>}</tr>)}</tbody></table>
      {m.over ? <><h1>{sc.winner === 0 ? 'Vitória' : 'Derrota'}</h1><table><thead><tr><th>{m.a.last}</th><th style="text-align:center">Estatística</th><th class="r">{m.b.last}</th></tr></thead><tbody>{([['Pontos ganhos', sc.ptsWon[0], sc.ptsWon[1]], ['Quebras', `${sc.brk[0]} de ${sc.brkCh[0]}`, `${sc.brk[1]} de ${sc.brkCh[1]}`], ['Aces', st[0].aces + m.simStats.aces[0], st[1].aces + m.simStats.aces[1]], ['Duplas faltas', st[0].df + m.simStats.df[0], st[1].df + m.simStats.df[1]], ...(st[0].win + st[1].win + st[0].ue + st[1].ue > 0 ? [['Bolas vencedoras', st[0].win, st[1].win], ['Erros não forçados', st[0].ue, st[1].ue], ['Saque mais rápido', st[0].top ? `${Math.round(st[0].top)} km/h` : '–', st[1].top ? `${Math.round(st[1].top)} km/h` : '–']] : [])] as [string, any, any][]).map(([n, a, b]) => <tr><td><b>{a}</b></td><td style="text-align:center">{n}</td><td class="r"><b>{b}</b></td></tr>)}</tbody></table><button class="btn y w" onClick={() => finish()}>Continuar</button></>
        : <><div class="mom" aria-hidden="true">{mom.map((v) => <i style={`--h:${Math.abs(v) * 96};transform:translateY(${v > 0 ? '-50%' : '50%'});${v < 0 ? 'background:#a9b0a5' : ''}`} />)}</div>
          {m.mode === 'key' ? <p class="mut">Os pontos comuns são simulados. Você assume nos break, set e match points.</p> : <div class="row wrap"><Seg label="Velocidade" v={String(m.speed) as '1' | '2'} o={[['1', 'Ao vivo'], ['2', 'Rápido']]} on={(v) => { m.speed = +v; re((x) => x + 1); }} /><button class="btn o s" onClick={() => { let n = 0; while (!m.over && n++ < 900) m.simPoint(); re((x) => x + 1); }}>Ir para o resultado</button></div>}
          <div class="pick">{TAC.map(([t, n, d]) => <button class={m.tactic === t ? 'on' : ''} aria-pressed={m.tactic === t} onClick={() => { m.tactic = t; re((x) => x + 1); }}><b>{n}</b><span class="mut sm">{d}</span></button>)}</div><Compare a={m.a} b={m.b} surf={ev.surf} />
          <div class="row wrap"><button class="btn y" onClick={() => { m.setMode('play'); re((x) => x + 1); }}>Assumir a partida</button>{m.mode === 'sim' && <button class="btn o" onClick={() => { m.setMode('key'); re((x) => x + 1); }}>Jogar só os decisivos</button>}</div></>}</div></div>}<span hidden>{fullName(m.a)}</span></div>;
}
