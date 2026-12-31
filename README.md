# Qualy

Jogo de carreira no tênis, para navegador de PC e celular. Você tem 18 anos, nenhum ponto na ATP e um técnico barato. O caminho vai do quali de um M15 até os Grand Slams e as ATP Finals.

## Rodar

```
npm install
npm run dev
```

Abra o endereço que aparece no terminal. Para jogar no celular, com os dois na mesma rede Wi-Fi:

```
npm run dev -- --host
```

Abra no celular o endereço "Network". Se não carregar, libere o Node no firewall do Windows. No iPhone, a tela cheia só funciona adicionando o jogo à tela de início.

`npm run build` gera a versão final em `dist/`, que pode ir para qualquer hospedagem estática.

## Controles

| Ação | PC | Celular |
|---|---|---|
| Mover e mirar | Setas ou WASD | Arrastar no lado esquerdo |
| Topspin, reto, slice | J, K, L | Botões |
| Lob, curta | I, U | Botões |
| Sacar | Segurar um golpe e soltar na faixa amarela | Igual |
| Pausa, tela cheia | Esc, F | Botão Pausa |

Segurar o golpe antes de a bola chegar aumenta a força. Dá para jogar tudo, jogar só os pontos decisivos ou simular, e trocar no meio da partida pela Pausa. O jogo-treino, na tela Treino, deixa experimentar os quatro pisos sem valer nada.

## Saves

São três carreiras, salvas sozinhas no navegador. Limpar os dados do navegador apaga tudo: use Ajustes > Exportar arquivo para guardar uma cópia ou levar a carreira para outro aparelho.

## O que é real e o que é aproximado

| Item | Situação |
|---|---|
| Pontos e regra do ranking | ATP Rulebook 2027, capítulo 9 |
| Torneios da ATP | Calendário 2027 |
| Challengers e M15/M25 | Calendário 2026 projetado para 2027 |
| Masters de Toronto | Reduzido a uma semana, porque se sobrepõe a Cincinnati |
| Premiação, salários e viagens | Valores aproximados |
| Jogadores do topo | 63 nomes parodiados, com rostos gerados que não copiam os reais |
| Demais jogadores | Fictícios |

Os nomes parodiados ficam em `src/data/parody.ts`. Reveja-os antes de qualquer uso comercial.

Fontes: [ATP Rulebook 2027, capítulo 9](https://www.atptour.com/-/media/files/rulebook/2027/2027-rulebook-chapter-9_21dec26.pdf), [ATP Tour 2027](https://en.wikipedia.org/wiki/2027_ATP_Tour), [Challenger Tour 2026](https://en.wikipedia.org/wiki/2026_ATP_Challenger_Tour), [ITF masculino 2026](https://en.wikipedia.org/wiki/2026_ITF_Men%27s_World_Tennis_Tour).

## Código

| Pasta | Conteúdo |
|---|---|
| `src/core` | Mundo, ranking, chaves, simulação e carreira, sem interface |
| `src/match` | Física, IA, desenho da quadra e som da partida jogada |
| `src/data` | Calendário, países, nomes e pontos |
| `src/face`, `src/ui`, `src/store` | Rostos, telas e saves |

## Testes e calibração

```
npm test                          regras, chaves, pontos, temporada e save
npx tsx scripts/world.ts 7 10     simula 10 temporadas do circuito
npx tsx scripts/gap.ts            quanto o ranking pesa no resultado
npx tsx scripts/physics.ts        compara os pisos na física real
npx tsx scripts/career.ts         carreiras automáticas de 10 anos
node scripts/e2e.mjs shots desk   percurso no Chrome (ou mob), depois do build
```
