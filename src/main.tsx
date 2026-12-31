import { render } from 'preact';
import { useState } from 'preact/hooks';
import '@fontsource/sofia-sans-extra-condensed/600.css';
import '@fontsource/sofia-sans-extra-condensed/700.css';
import '@fontsource/sofia-sans-extra-condensed/800.css';
import '@fontsource-variable/public-sans';
import './ui/style.css';
import { cityOf, CAT_NAME, roundOf } from './data/events';
import { ATTRS } from './core/types';
import { yearOf } from './core/season';
import { setSound } from './match/audio';
import { Create, Title } from './ui/create';
import { bump, dm, G, go, me, num, sheet, type Tab, usd, useGame } from './ui/game';
import { MatchView } from './ui/match';
import { Logo, Sheet } from './ui/parts';
import { Calendar, EventSheet, Home, nameOf, Tournament } from './ui/screens';
import { Finance, PlayerSheet, Profile, Ranking, Settings, StaffScreen, Training } from './ui/screens2';

setSound(localStorage.getItem('qualy-som') !== '0');
const NAV: [Tab, string][] = [['inicio', 'Início'], ['calendario', 'Calendário'], ['torneio', 'Torneio'], ['ranking', 'Ranking'], ['treino', 'Treino'], ['comissao', 'Comissão'], ['financas', 'Finanças'], ['perfil', 'Perfil'], ['ajustes', 'Ajustes']];
const VIEW: Record<Tab, () => preact.JSX.Element> = { inicio: Home, calendario: Calendar, torneio: Tournament, ranking: Ranking, treino: Training, comissao: StaffScreen, financas: Finance, perfil: Profile, ajustes: Settings };

function Report() {
  const r = G.report!, up = r.gains.map((v, i) => [v, i] as const).filter((x) => x[0] > 0.12).sort((a, b) => b[0] - a[0]).slice(0, 5), close = () => { G.report = null; bump(); };
  return <Sheet modal onClose={close}><div class="stk" style="gap:16px"><h1>{r.outcome ? (r.outcome.code === 0 ? 'Campeão!' : roundOf(r.ev!, r.outcome.code)) : 'Semana fechada'}</h1>{r.outcome && r.ev && <p>{CAT_NAME[r.ev.cat]} {cityOf(r.ev)}: <b>+{r.outcome.pts} pontos</b> e <b>{usd(r.outcome.money)}</b> em prêmios.{r.champ && r.champ !== G.w!.me ? ` Título de ${nameOf(r.champ)}.` : ''}{r.ev.cat.startsWith('M') && r.outcome.pts > 0 ? ' Pontos de ITF entram no ranking uma semana depois.' : ''}</p>}
    <div class="row" style="gap:28px"><div><p class="sm mut">Ranking</p><p class="d" style="font-size:44px">{r.to ? `Nº ${r.to}` : 'Sem'}</p></div>{r.from > 0 && r.to > 0 && r.from !== r.to && <p class={`d ${r.to < r.from ? 'okc' : 'bad'}`} style="font-size:28px">{r.to < r.from ? `subiu ${r.from - r.to}` : `caiu ${r.to - r.from}`}</p>}<div><p class="sm mut">Pontos</p><p class="d" style="font-size:44px">{num(r.ptsTo)}</p></div></div>
    {!!up.length && <div><h3>Evolução</h3>{up.map(([v, i]) => <div class="row sb" style="border-bottom:1px solid var(--rule);padding:4px 0"><span>{ATTRS[i][0]}</span><b class="okc">+{v.toFixed(1).replace('.', ',')}</b></div>)}</div>}<button class="btn y w" onClick={close}>Próxima semana</button></div></Sheet>;
}
function App() {
  useGame(); const [cr, setCr] = useState(0); const w = G.w; if (!w) return cr ? <Create slot={cr} back={() => setCr(0)} /> : <Title onNew={setCr} />; if (cr) setTimeout(() => setCr(0));
  const p = me(), u = w.user!, V = VIEW[G.tab], main: [Tab, string][] = [['inicio', 'Início'], [w.live ? 'torneio' : 'calendario', w.live ? 'Torneio' : 'Calendário'], ['ranking', 'Ranking'], ['treino', 'Treino']];
  return <><div class="shell"><nav class="nav" aria-label="Principal"><Logo />{NAV.map(([t, n]) => <button class={`t ${G.tab === t ? 'on' : ''}`} aria-current={G.tab === t ? 'page' : undefined} onClick={() => go(t)}>{n}{(t === 'torneio' && w.live) || (t === 'financas' && u.offers.length) ? <span class="dot" /> : null}</button>)}</nav>
    <header class="bar"><dl><dt>Semana</dt><dd>{dm(w.W)}<span class="dk"> {yearOf(w.W)}</span></dd></dl><dl><dt>Ranking</dt><dd>{p.pts ? num(p.rank) : 'Sem'}</dd></dl><dl><dt>Pontos</dt><dd>{num(p.pts)}</dd></dl><dl><dt>Caixa</dt><dd class={u.money < 0 ? 'bad' : ''}>{usd(u.money)}</dd></dl><span class="sp" /><dl class="dk"><dt>Cansaço</dt><dd>{Math.round(p.fat)}%</dd></dl></header><main><V key={G.tab} /></main>
    <nav class="tabs" aria-label="Principal">{main.map(([t, n]) => <button class={G.tab === t ? 'on' : ''} onClick={() => go(t)}>{n}</button>)}<button class={main.some((x) => x[0] === G.tab) ? '' : 'on'} onClick={() => sheet({ k: 'mais' })}>Mais</button></nav></div>
    {G.sheet?.k === 'player' && <PlayerSheet key={G.sheet.id} id={G.sheet.id} />}{G.sheet?.k === 'event' && <EventSheet id={G.sheet.id} />}{G.sheet?.k === 'mais' && <Sheet onClose={() => sheet(null)}><h1>Menu</h1><div style="clear:both;padding-top:14px">{NAV.filter(([t]) => !main.some((x) => x[0] === t)).map(([t, n]) => <button style="display:block;width:100%;padding:15px 0;border-bottom:1px solid var(--rule)" class="d" onClick={() => go(t)}><span style="font-size:27px">{n}</span></button>)}</div></Sheet>}
    {G.report && <Report />}{((G.match && w.live?.pending) || G.practice) && <MatchView />}{((G.toast && !G.match) || G.saveErr) && <div class="toast" role="status">{G.toast || 'Não foi possível salvar. Exporte a carreira em Ajustes.'}</div>}</>;
}
render(<App />, document.getElementById('app')!);
