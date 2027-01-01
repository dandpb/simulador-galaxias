# Como repetir uma rodada no navegador

Uma repetição deve levar a galáxia à mesma idade simulada quando a pessoa pausa para olhar uma cauda de maré, muda a velocidade de exibição ou consulta a massa estelar. A proposta abaixo define como testar esse compromisso.

## O que identifica o experimento

Guardar a semente junto com cenário, parâmetros em unidades físicas, versão das regras de evolução, versão do gerador aleatório, resolução numérica e regra do passo temporal. Assim se distingue uma repetição exata de um experimento pareado em que só a inclinação de uma colisão mudou.

O padrão ECMAScript deixa a estratégia de `Math.random()` a cargo da implementação e sua chamada não recebe semente. Um gerador explícito permite reconstruir as amostras. Uma opção é sortear por chave e contador, como na família Random123. Na simulação, a chave pode identificar a semente e o processo, e o contador pode identificar a partícula, o passo e o número do sorteio. Isso preserva o sorteio de uma partícula mesmo se a ordem de visita mudar. Usar uma sequência separada para os efeitos visuais. [ECMAScript, Math.random](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-math.random) · [Random123, documentação dos autores](https://www.thesalmons.org/john/random123/releases/1.11.2pre/docs/)

## Como o tempo avança

Na primeira versão do experimento, escolher um passo físico fixo `Δt` por cenário e contar os passos concluídos. Para uma rodada iniciada em `t₀`, a idade indicada é `t₀ + n × Δt`. Medir se o passo é suficientemente pequeno repetindo um caso com `Δt/2` e comparando a mesma idade física, sobretudo perto da maior aproximação entre duas galáxias. Essa repetição testa a precisão da integração e tem configuração própria.

A animação pode interpolar os dois últimos estados completos para desenhar o movimento. O navegador agenda as chamadas de `requestAnimationFrame` nas oportunidades de renderização. Um worker dedicado pode avançar a física e publicar estados com número de passo e idade. A câmera e as medições leem esses estados. Se o computador atrasar, a apresentação pode avançar mais devagar, preservando a sequência dos passos. Ao retomar uma pausa, o contador continua do passo confirmado. [HTML, quadros de animação](https://html.spec.whatwg.org/multipage/imagebitmap-and-animations.html#animation-frames) · [HTML, workers](https://html.spec.whatwg.org/multipage/workers.html)

## Que igualdade verificar

Proposta para uma implementação de referência com ordem de operações estável: comparar os estados completos no mesmo passo, incluindo o estado do gerador se ele for sequencial. Registrar um resumo criptográfico da representação canônica, com partículas ordenadas por identificador. Entre dispositivos, definir previamente tolerâncias absolutas e relativas por observável e por idade. A linguagem de shaders WGSL admite variação em operações de ponto flutuante. Uma GPU, quando usada para a física, precisa de verificação própria antes de oferecer igualdade bit a bit. [WGSL, avaliação de ponto flutuante](https://www.w3.org/TR/WGSL/#floating-point-evaluation)

| Ensaio proposto | Critério observável |
| --- | --- |
| Rodar a mesma receita até o mesmo passo com cadências regulares, irregulares e sem desenho | Na implementação de referência, os resumos dos estados coincidem. |
| Pausar, orbitar a câmera, abrir uma medição e fechar o painel | O passo e o estado físico permanecem iguais durante a pausa. Ao retomar, o estado no passo de comparação coincide com o da rodada contínua. |
| Repetir com o painel aberto e fechado, trocando a resolução da imagem | Os observáveis físicos coincidem no mesmo passo. Para medidas que dependem da projeção, fixar também a orientação e a abertura de medição. |
| Repetir em dispositivos distintos | Medir diferenças de massa estelar, raio de meia massa ou separação entre núcleos, conforme o cenário. A aprovação depende das tolerâncias escolhidas para o experimento. |

## Como avaliar o custo

Em cada dispositivo de referência, fixar cenário, semente, número de elementos, intervalo de passos e tamanho de imagem. Após o aquecimento, registrar por repetição a mediana e o percentil 95 do intervalo entre quadros e do tempo de CPU por passo. Registrar também os passos por segundo e o custo adicional ao abrir uma medição. Variar separadamente a resolução física e a resolução visual. `performance.now()` oferece um relógio monotônico com precisão que pode ser reduzida pelo navegador. Em uma implementação com trabalho assíncrono de GPU, identificar separadamente o tempo de submissão pela CPU e o tempo de execução medido na GPU quando disponível. Os limites de fluidez serão definidos a partir dessas medições. [W3C, High Resolution Time](https://www.w3.org/TR/hr-time-3/) · [WebGPU, consultas de timestamp](https://www.w3.org/TR/webgpu/#timestamp-query)
