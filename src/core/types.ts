export type Surf = 'H' | 'C' | 'G' | 'I';
export const SURFS: Surf[] = ['H', 'C', 'G', 'I'];
export const SURF_NAME: Record<Surf, string> = { H: 'Dura', C: 'Saibro', G: 'Grama', I: 'Indoor' };
export type Style = 'A' | 'D' | 'S' | 'T' | 'V';
export const STYLE_NAME: Record<Style, string> = { A: 'Agressivo de fundo', D: 'Contra-atacante', S: 'Sacador', T: 'Completo', V: 'Saque e voleio' };

export const enum A { SP, SA, RT, FH, BH, SL, VO, TO, SPD, STA, STR, FOC, NRV, TAC }
export const ATTRS = [
  ['Saque, potência', 'Golpes'], ['Saque, precisão', 'Golpes'], ['Devolução', 'Golpes'], ['Forehand', 'Golpes'], ['Backhand', 'Golpes'],
  ['Slice', 'Golpes'], ['Voleio', 'Golpes'], ['Toque', 'Golpes'], ['Velocidade', 'Físico'], ['Resistência', 'Físico'], ['Força', 'Físico'],
  ['Foco', 'Mental'], ['Frieza', 'Mental'], ['Leitura tática', 'Mental'],
] as const;
export const LEVEL_W = [0.12, 0.08, 0.11, 0.15, 0.12, 0.03, 0.04, 0.03, 0.1, 0.06, 0.04, 0.05, 0.04, 0.03];

/** [semana em que entra no ranking, evento, pontos, rodada, ano, obrigatório?] */
export type Res = [number, number, number, number, number, number];
/** Rodadas: 0 campeão, 1 final, 2 semi, 3 quartas, 4 R16, 5 R32, 6 R64, 7 R128, 8.. quali (8 = última rodada), 12 grupos */
export const ROUND_NAME = ['Campeão', 'Final', 'Semifinal', 'Quartas', 'Oitavas', 'R32', 'R64', 'R128', 'Quali, última rodada', 'Quali, 2ª rodada', 'Quali, 1ª rodada', '', 'Grupos'];
/** nome da rodada; qr = rodadas do quali daquele torneio */
export const roundName = (code: number, qr: number) => (code > 8 && code < 12 ? `Quali, ${qr - (code - 8)}ª rodada` : ROUND_NAME[code]);

export interface Player {
  id: number; first: string; last: string; nat: string; born: number; h: number; hand: 'D' | 'C'; bh: 1 | 2; style: Style;
  a: number[]; aff: number[]; pot: number; peak: number; form: number; fat: number; inj: number;
  res: Res[]; rank: number; pts: number; high: number; prev: number; face: number; look: string;
  titles: [number, number][]; busy: number; w: number; l: number;
}
export type Cat = 'GS' | '1000' | '500' | '250' | 'CH175' | 'CH125' | 'CH100' | 'CH75' | 'CH50' | 'M25' | 'M15' | 'Finals' | 'NextGen';
export interface Ev { id: number; w: number; len: number; cat: Cat; surf: Surf; draw: number; city: string; nat: string; mand: boolean; speed: number }
export const fullName = (p: { first: string; last: string }) => `${p.first} ${p.last}`;
export const shortName = (p: { first: string; last: string }) => `${p.first[0]}. ${p.last}`;
