# Disco de partículas em um halo fixo

Abra [disco.html](disco.html) diretamente no navegador. O arquivo contém seu módulo WebAssembly e funciona sem conexão. A mesma semente e a mesma população recuperam a rodada. Alterar qualquer uma reinicia o relógio. O navegador respeita a preferência de movimento reduzido.

Os traçadores se movem em duas dimensões num potencial logarítmico estático Φ = ln(r² + 0,04)/2. O raio do núcleo é 0,2 e a velocidade circular assintótica é 1 em unidades normalizadas. A semente determina a posição e a velocidade tangencial inicial, entre 88% e 112% da velocidade circular local. Cada quadro avança quatro passos de 0,005 por integração de Verlet. O painel acompanha a variação relativa da energia e do momento angular totais e a média do tempo de cálculo. A renderização fica fora desse tempo. Este é um experimento orbital. O modelo não simula autogravidade, formação estelar ou fusão.

## Reprodução

No Ubuntu ou WSL, com Blood 0.0.28, Clang 18 e Node 22, execute `bash testar.sh` nesta pasta. Se wasm-ld estiver ausente, o script baixa lld-19 do repositório Ubuntu e o extrai temporariamente. Para indicar outro binário, defina BLOOD_WASM_LD.

O script compila o módulo, testa intervalo do gerador, repetição, passo inválido, deriva de energia e momento angular, reversibilidade e convergência em uma órbita circular conhecida. Compara 10 mil e 100 mil partículas com a integração JavaScript equivalente. São 24 pares com alternância de ordem após aquecimento. Somente após passar nos testes o script gera o HTML autônomo a partir de view.html. A medição em Node não estima o FPS do navegador.
