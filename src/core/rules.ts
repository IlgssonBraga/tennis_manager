/** Placar de tênis. Usado na partida jogada e na simulada. */
export interface Format { best: 3 | 5; games: 4 | 6; noAd: boolean; finalTB: 7 | 10 }
export const F_BO3: Format = { best: 3, games: 6, noAd: false, finalTB: 7 };
export const F_SLAM: Format = { best: 5, games: 6, noAd: false, finalTB: 10 };
export const F_NEXT: Format = { best: 5, games: 4, noAd: true, finalTB: 7 };
export type Side = 0 | 1;

export class Score {
  sets: [number, number][] = [];
  tbs: (number | null)[] = [];
  g: [number, number] = [0, 0];
  p: [number, number] = [0, 0];
  tb = false; server: Side; first: Side; winner: Side | -1 = -1;
  ptsWon: [number, number] = [0, 0]; brk: [number, number] = [0, 0]; brkCh: [number, number] = [0, 0];
  private tbFirst: Side = 0;
  constructor(public f: Format, server: Side) { this.server = this.first = server; }
  setsWon(s: Side) { return this.sets.filter((x) => (x[0] > x[1] ? 0 : 1) === s).length; }
  get isFinalSet() { return this.sets.length === this.f.best - 1; }
  get tbTarget() { return this.isFinalSet ? this.f.finalTB : 7; }
  /** lado do saque: 0 = direita (iguais), 1 = esquerda (vantagem) */
  get court(): 0 | 1 { return ((this.p[0] + this.p[1]) % 2) as 0 | 1; }
  private winsGame(s: Side) { const o = (1 - s) as Side; return this.f.noAd ? this.p[s] >= 3 && this.p[s] + 1 > this.p[o] : this.p[s] >= 3 && this.p[s] - this.p[o] >= 1; }
  private winsSetWithGame(s: Side) { const o = (1 - s) as Side, G = this.f.games; const g = this.g[s] + 1; return g >= G && (g - this.g[o] >= 2) || (this.tb); }
  gamePoint(s: Side) { if (this.tb) { const o = (1 - s) as Side; return this.p[s] + 1 >= this.tbTarget && this.p[s] + 1 - this.p[o] >= 2; } return this.winsGame(s); }
  setPoint(s: Side) { return this.gamePoint(s) && this.winsSetWithGame(s); }
  matchPoint(s: Side) { return this.setPoint(s) && this.setsWon(s) + 1 > this.f.best / 2; }
  breakPoint() { return !this.tb && this.gamePoint((1 - this.server) as Side); }
  key(): '' | 'match' | 'set' | 'break' {
    if (this.matchPoint(0) || this.matchPoint(1)) return 'match';
    if (this.setPoint(0) || this.setPoint(1)) return 'set';
    return this.breakPoint() ? 'break' : '';
  }
  /** registra o ponto; devolve o que foi fechado */
  point(s: Side): 'point' | 'game' | 'set' | 'match' {
    if (this.winner >= 0) return 'match';
    const o = (1 - s) as Side; this.ptsWon[s]++;
    if (this.tb) {
      this.p[s]++;
      if (this.p[s] >= this.tbTarget && this.p[s] - this.p[o] >= 2) return this.closeGame(s, this.p[o]);
      const n = this.p[0] + this.p[1]; this.server = (Math.floor((n + 1) / 2) % 2 === 0 ? this.tbFirst : 1 - this.tbFirst) as Side;
      return 'point';
    }
    const bp = this.breakPoint(); if (bp) this.brkCh[(1 - this.server) as Side]++;
    if (this.winsGame(s)) { if (s !== this.server) this.brk[s]++; return this.closeGame(s, null); }
    this.p[s]++;
    return 'point';
  }
  private closeGame(s: Side, tbLoser: number | null) {
    const o = (1 - s) as Side, wasTb = this.tb; this.g[s]++; this.p = [0, 0];
    this.server = wasTb ? ((1 - this.tbFirst) as Side) : ((1 - this.server) as Side);
    const done = wasTb || (this.g[s] >= this.f.games && this.g[s] - this.g[o] >= 2);
    if (done) {
      this.sets.push([...this.g]); this.tbs.push(tbLoser); this.g = [0, 0]; this.tb = false;
      if (this.setsWon(s) > this.f.best / 2) { this.winner = s; return 'match'; }
      return 'set';
    }
    const T = this.f.games === 4 ? 3 : 6;
    if (this.g[0] === T && this.g[1] === T) { this.tb = true; this.tbFirst = this.server; }
    return 'game';
  }
  labels(): [string, string] {
    if (this.tb) return [String(this.p[0]), String(this.p[1])];
    const L = ['0', '15', '30', '40']; const [a, b] = this.p;
    if (a >= 3 && b >= 3) return a === b ? ['40', '40'] : a > b ? ['AD', '40'] : ['40', 'AD'];
    return [L[a], L[b]];
  }
  /** "6-4 3-6 7-6(5)" do ponto de vista de s */
  text(s: Side = 0) { return this.sets.map((x, i) => `${x[s]}-${x[1 - s]}${this.tbs[i] != null ? `(${this.tbs[i]})` : ''}`).join(' '); }
}
