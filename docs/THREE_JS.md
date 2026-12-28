# A cena de cristal na v0.2.0

Para o ensaio de 20 ciclos, use `node scripts/webgl.mjs --long` depois de gerar a build. O arquivo `.qa/webgl-long.json` fica separado da amostra curta de cinco ciclos. Veja [as medições desta edição](QA_REPORT.md).

## O caminho até um quadro

`Crystal.tsx` declara um botão e um elemento `.cube-slot`. Cada botão guarda seu próprio estado `split`. O HTML inicial já contém o SVG. Na primeira interação, `useMotion` carrega `scene.ts` se o movimento estiver habilitado. A função `mountScene(slots)` pede um contexto WebGL 2 com transparência e preferência de baixo consumo.

Há dois pontos de montagem, um junto à mão e outro na seção de competências. Um `IntersectionObserver` escolhe o visível. A função `activate` transfere o mesmo canvas ao elemento selecionado. `ResizeObserver` e o evento de redimensionamento da janela mantêm a área de desenho quadrada, mesmo após rotação do celular ou zoom. O buffer só muda quando variam suas dimensões ou a densidade de pixels.

## Da grade ao cristal

Na v0.1, os oito fragmentos assumiam a mesma formação nas duas seções. A capa conserva esse comportamento. Em `Skills.tsx`, o estado React seleciona a tecnologia e deriva sua categoria. O componente `Crystal` recebe os dois valores, expostos em `data-technology` e `data-category`. Trocar de seleção preserva o botão e seu ponto de montagem.

- A categoria escolhe a cor do vidro, o reflexo e o deslocamento angular. O tipo `Category` de `src/data/technologies.ts` também tipa o mapa `palettes`. Assim, o compilador avisa quando falta uma paleta para uma categoria nova.
- Ao separar os fragmentos, sete deles descrevem uma órbita, com pequenas variações de profundidade. O oitavo aproxima a face frontal e mostra o ícone da seleção. A aproximação dura 420 ms no relógio da cena. Reunir o cristal volta a mostrar o objeto inteiro, mantendo a cor da categoria e a ficha HTML.
- `emblem.ts` consulta `/technology.svg` na primeira ativação da cena de competências. A partir do símbolo local, monta uma imagem SVG de 128 × 128. O material usa o canal alfa da textura como máscara. A mesma instância de `Texture` recebe os próximos desenhos. Cada carregamento verifica se o símbolo continua selecionado antes de atualizar a textura. A cena continua funcionando se o ícone falhar.
- Na pausa, com movimento reduzido ou sem WebGL, `crystal.css` organiza os mesmos oito elementos em SVG, com o ícone da seleção. A interação pelo botão continua disponível. Os rótulos, as evidências e os links da tecnologia ficam no HTML e podem ser lidos independentemente da cena.

## Câmera, geometria e materiais

A câmera em perspectiva tem campo de visão de 29°, proporção 1 e posição Z de 4,1. O grupo `cloud` fica na origem. A posição em relação à mão é uma decisão de CSS em `cover.css`. Dentro da cena, a câmera enquadra o cristal independentemente da largura do navegador.

Uma `BoxGeometry` atende à casca, ao núcleo e aos oito fragmentos. Há três materiais com o mesmo programa de shader. Um atende à casca e aos sete satélites, outro ao núcleo e o último à peça que exibe a tecnologia. A cena inteira exige duas chamadas de desenho por quadro e a separada exige oito. As mudanças de filtro preservam as malhas, os materiais, a geometria e o renderizador.

Na capa, os três bits do índice de cada fragmento definem os sinais das coordenadas X, Y e Z. Na seção de competências, o parâmetro `orbit` interpola a posição entre essa montagem e a órbita. As funções seno e cosseno recebem sete ângulos espaçados por uma volta dividida por sete. Assim o centro e os satélites se movem com as mesmas oito caixas da capa.

A luz é calculada no shader. Não há mapas externos de ambiente nem passes de pós-processamento. Em `glass.ts`, o vertex shader envia ao fragment shader as coordenadas UV da face, a normal transformada e o vetor até a câmera. O fragment shader usa três formas de contraste.

1. A direção da normal mistura violeta, ciano e lilás. O uniforme `stage` distingue a capa das competências. Nas competências, `tint` e `gleam` recebem as cores da categoria por interpolação e `daylight` reduz o brilho interno sobre o fundo claro.
2. A reflexão e o produto escalar entre a normal e o observador criam uma borda luminosa que muda ao girar.
3. A distância UV até a aresta produz os chanfros. `fwidth` suaviza as linhas e `time` desloca uma faixa especular. O núcleo é desenhado primeiro, com mistura própria e sem gravar profundidade.

É uma interpretação gráfica do vidro. Não simula refração física nem lê pixels do restante da página.

## Interação e desempenho

A coordenada do ponteiro passa para o intervalo de −1 a 1 e é interpolada antes de entrar na rotação. O scroll modifica o ângulo conforme a posição do ponto de montagem. No toque, a divisão das peças usa o mesmo evento de clique do teclado. O estado é lido de `data-split` a cada quadro, sem atualizar componentes React a cada passo.

O tempo é calculado pelo intervalo entre quadros, limitado a 50 ms. O alvo temporal é próximo de 60 quadros por segundo no desktop e 30 em telas pequenas ou de ponteiro impreciso. Esses limites são objetivos de desenho. A taxa efetiva depende da GPU e da frequência da tela. A densidade de pixels é limitada a 1,8 e 1,35, respectivamente.

`activate` cancela o próximo quadro ao sair das duas áreas ou ocultar o documento. A perda do contexto retira `data-live`, expondo o SVG. A função `release` desvincula a geometria, os materiais e a textura do contexto perdido. O Three.js volta a registrá-los no próximo quadro válido após a restauração. Fazer essa limpeza durante a perda evita tentar apagar buffers antigos no contexto restaurado.

Ao pausar ou sair da página, a função devolvida por `mountScene` interrompe a leitura do sprite, remove observadores e ouvintes, libera os recursos, descarta o renderizador, solicita a liberação do contexto e retira o canvas. Ao voltar, a preferência de movimento e a intenção de interação voltam a determinar se a cena será criada.

## Testar e ajustar

- Inspecione `.cube-slot[data-live]` depois de mover o mouse. Clique no cubo e observe a troca entre uma casca e oito partes. Role até competências e procure o mesmo canvas.
- Para ajustar a altura em relação à mão, altere `top` e `left` de `.crystal`. Para ajustar a perspectiva, altere a câmera e confirme que todos os vértices cabem no quadrado.
- Rode `npm test -- --grep "WebGL"` para verificar contexto indisponível, perda simulada com `WEBGL_lose_context`, recuperação, mudança de seção e pausa.
- Com a preferência de movimento reduzido ou sem WebGL 2, o botão continua alternando entre uma e oito figuras SVG. A navegação e a leitura não dependem do contexto gráfico.

## Medir a cena ativa

Depois de `npm run build`, rode `node scripts/webgl.mjs`. Por padrão o script abre uma prévia local do Vite e a encerra no final. É possível definir `BASE_URL` para outra prévia em loopback e `PW_CHANNEL` para escolher o canal Chromium do Playwright. A saída fica no terminal e em `.qa/webgl.json`.

Apenas em loopback, `mountScene` procura a função opcional `window.__santoniGL`, instalada pelo script antes da navegação. Ela lê os contadores de `renderer.info` e os instantes dos quadros que chegaram à chamada de desenho. A aplicação comum não grava amostras nem envia telemetria.

O roteiro separa capa, competências, trocas rápidas de filtro, seleção de itens, mudanças de tema e janela estreita. Confere se os quadros cessam fora das seções e enquanto o documento fica oculto. Quando o navegador conserva o foco nas duas abas, o script simula `document.hidden` e o evento `visibilitychange` e registra `simulated`. Isso testa a reação do aplicativo, sem certificar a suspensão nativa do navegador ou do sistema operacional.

Após cinco idas aos estudos de caso e voltas à cena ativa, a saída mostra amostras do heap JavaScript após coleta forçada, contagens de nós e ouvintes do documento, instâncias ativas e recursos liberados. A memória inclui a aplicação e o navegador. Oscilações isoladas não comprovam vazamento. A taxa de quadros descreve a cadência das chamadas no ambiente medido. Ela não mede o tempo de GPU nem o INP de visitantes reais. Consulte o campo `renderer` antes de comparar equipamentos.
