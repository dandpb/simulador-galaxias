# Desenhar um simulador de formação e colisão de galáxias no navegador

Label: wayfinder:map

## Destination

Definir uma especificação verificável para um laboratório visual no navegador com três experimentos livres: formar um disco, acompanhar o nascimento de várias galáxias numa região e estudar a colisão de duas galáxias já formadas. O mapa estará completo quando os modelos físicos, as medidas que os validam e a experiência de exploração estiverem definidos para os três.

## Notes

- O usuário escolheu definir os parâmetros antes da rodada e conservar a semente ao repetir um experimento. A vista principal é cinematográfica, em tela cheia, com medições sob demanda.
- A direção visual e o nível de detalhe físico precisam funcionar na mesma cena. Registrar o significado de cores, escalas e tempo quando uma leitura científica for aberta.
- Vocabulário no [glossário do laboratório](../../CONTEXT.md). Usar Wayfinder para o mapa, research para as fontes, prototype para decisões visuais ou medições experimentais, grilling e domain-modeling para as decisões com o usuário.
- O rastreador é local. Os filhos vivem em `issues/`. A próxima decisão disponível é o primeiro arquivo aberto e sem responsável cujas dependências estejam resolvidas.

## Decisions so far

- [Que aproximações preservam a formação do disco e as marés de uma colisão?](issues/01-fisica-do-disco-e-da-colisao.md) — O raio de meia massa e as caudas de maré permitem testar duas aproximações de dinâmica galáctica.
- [Como representar uma região onde várias galáxias nascem?](issues/02-fisica-da-regiao.md) — O catálogo pode acompanhar separadamente a formação de um halo e o aparecimento de suas primeiras estrelas.
- [Como repetir uma rodada pela semente sem atrelar a física aos quadros?](issues/03-repeticao-no-navegador.md) — A comparação usa a mesma idade simulada, uma receita reproduzível e verificações independentes da câmera.

## Not yet specified

O desenho exato dos controles dependerá dos modelos escolhidos. Os limites por dispositivo e o comportamento visual em regiões muito densas dependerão dos experimentos e de medições de desempenho.

## Out of scope

Modificar parâmetros físicos no meio de uma rodada fica fora do fluxo escolhido pelo usuário.
