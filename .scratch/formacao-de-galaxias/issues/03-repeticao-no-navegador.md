# Como repetir uma rodada pela semente sem atrelar a física aos quadros?

Type: research
Label: wayfinder:research
Status: resolved
Responsável pela pesquisa: dandpb
Parent: [Desenhar um simulador de formação e colisão de galáxias no navegador](../map.md)

## Question

Investigar passos de tempo, fontes de aleatoriedade e limites de reprodutibilidade entre dispositivos. Quais recursos do navegador permitem separar física, desenho e coleta de medições? Como verificar essas propriedades sem prometer desempenho antes de medir?

## Answer

A repetição requer semente, parâmetros, versão das regras e configuração numérica. A física avança por passos próprios, e a câmera lê o estado já calculado. Testar igualdade no mesmo passo na implementação de referência e tolerâncias por medição entre dispositivos. O [protocolo de repetição e desempenho no navegador](../pesquisa/repeticao-no-navegador.md) descreve como verificar a proposta.
