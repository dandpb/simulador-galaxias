# Como representar uma região onde várias galáxias nascem?

## O que acontece na região

A gravidade amplifica pequenas diferenças de densidade. Nas simulações cosmológicas, posições e velocidades iniciais podem ser geradas a partir da mesma realização de um campo de perturbações, com um espectro de potência especificado. A semente escolhe essa realização. Mantê-la permite mudar a amplitude das perturbações preservando as fases e acompanhar o destino das mesmas regiões. [Hahn e Abel, condições iniciais cosmológicas](https://arxiv.org/abs/1103.6031)

Um halo é uma concentração de matéria gravitacionalmente ligada, dominada por matéria escura. Alguns halos de baixa massa conseguem reter gás e permanecer sem estrelas. A capacidade do gás de esfriar e atingir densidades que favorecem a formação estelar depende de sua história e do ambiente de radiação. Uma coleção de picos de densidade, por si só, permite investigar o crescimento de estruturas. Para falar do nascimento de uma galáxia luminosa é preciso acompanhar também a formação de uma população estelar. [Benítez-Llambay e Frenk, início da formação de galáxias em halos de baixa massa](https://arxiv.org/abs/2004.06124)

## Aproximação proposta para o navegador

Uma opção para prototipar é uma caixa tridimensional periódica em expansão. As condições iniciais forneceriam o campo de densidade e as velocidades correspondentes. A gravidade evoluiria a matéria escura em coordenadas comóveis, em relação à densidade média da caixa. Uma receita simplificada atribuiria a cada halo acompanhado reservatórios de gás disponível, gás frio e estrelas. Cada transferência entre eles teria origem, destino e massa registrados. O IllustrisTNG oferece referência para evolução cosmológica e processos do gás. A receita de reservatórios proposta aqui ainda precisa ser especificada e testada. [Modelo físico do IllustrisTNG](https://www.tng-project.org/data/docs/background/)

No catálogo da rodada, sugere-se marcar dois eventos por objeto: a primeira identificação de um halo ligado e a primeira população estelar formada nele. Uma identificação persistente entre instantes e um limite de resolução declarado ajudam a distinguir acúmulo de estrelas, fusões e flutuações numéricas na contagem. Se apenas os reservatórios forem modelados, a vista pode mostrar a posição e a massa estelar de cada sistema. Braços espirais ou nuvens de gás individuais seriam ilustrações, pois a receita não calcula sua estrutura interna. [Catálogos de halos, subhalos e árvores de fusão do IllustrisTNG](https://www.tng-project.org/data/docs/specifications/)

## Experimento e leituras sob demanda

Proposta de experimento: conservar semente, espectro de referência, caixa, resolução e modelo do gás. Variar só a amplitude inicial das perturbações. Acompanhar as mesmas regiões e verificar se muda o intervalo entre a identificação do halo e o primeiro episódio de formação estelar. Em cada rodada, exibir as duas contagens com o critério de detecção, a massa estelar acumulada em massas solares e a taxa de formação estelar em massas solares por ano, com janela temporal explícita. Mostrar o tempo em bilhões de anos e, se o modelo calcular a expansão, o desvio para o vermelho correspondente. Identificar as distâncias como comóveis ou físicas. [Unidades e medidas do catálogo IllustrisTNG](https://www.tng-project.org/data/docs/specifications/)

## Alcance da interpretação

O resultado de uma rodada descreve a região e as regras escolhidas. Para interpretar a abundância de galáxias como uma previsão cosmológica, seria preciso especificar a cosmologia e o espectro, comparar várias realizações e tamanhos de caixa, testar a convergência com a resolução e validar as prescrições do gás em relação a observações. O projeto EAGLE exemplifica como diferentes parâmetros de retorno de energia do gás alteram as propriedades das galáxias e como um programa de calibração avalia essas relações. [Calibração dos modelos EAGLE](https://arxiv.org/abs/1501.01311) · [Testes de volume, resolução e comparação com observações](https://doi.org/10.1093/mnras/stu2058)
