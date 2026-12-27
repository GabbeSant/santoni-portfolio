# A cena de cristal

## O caminho até um quadro

`Crystal.tsx` declara um botão e um elemento `.cube-slot`. Cada botão guarda seu próprio estado `split`. O HTML inicial já contém o SVG. Na primeira interação, `useMotion` carrega `scene.ts` se o movimento estiver habilitado. A função `mountScene(slots)` pede um contexto WebGL 2 com transparência e preferência de baixo consumo.

Há dois pontos de montagem, um junto à mão e outro na seção de competências. Um `IntersectionObserver` escolhe o visível. A função `activate` transfere o mesmo canvas ao elemento selecionado. `ResizeObserver` mantém a área de desenho quadrada, mesmo após rotação do celular ou zoom.

## Câmera, geometria e materiais

A câmera em perspectiva tem campo de visão de 29°, proporção 1 e posição Z de 4,1. O grupo `cloud` fica na origem. A posição em relação à mão é uma decisão de CSS em `cover.css`. Dentro da cena, a câmera enquadra o cristal independentemente da largura do navegador.

Uma `BoxGeometry` atende à casca, ao núcleo e aos oito fragmentos. A peça inteira desenha dois volumes. Separada, desenha oito caixas com o mesmo material. O índice binário da caixa determina o sinal de cada eixo. Assim, variar um único parâmetro afasta ou aproxima as oito peças.

A luz é calculada no shader. Não há mapas externos de ambiente nem passes de pós-processamento. Em `glass.ts`, o vertex shader envia ao fragment shader as coordenadas UV da face, a normal transformada e o vetor até a câmera. O fragment shader usa três formas de contraste.

1. A direção da normal mistura violeta, ciano e lilás. O uniforme `stage` desloca a paleta na segunda seção.
2. A reflexão e o produto escalar entre a normal e o observador criam uma borda luminosa que muda ao girar.
3. A distância UV até a aresta produz os chanfros. `fwidth` suaviza as linhas e `time` desloca uma faixa especular. O núcleo é desenhado primeiro, com mistura própria e sem gravar profundidade.

É uma interpretação gráfica do vidro. Não simula refração física nem lê pixels do restante da página.

## Interação e desempenho

A coordenada do ponteiro passa para o intervalo de −1 a 1 e é interpolada antes de entrar na rotação. O scroll modifica o ângulo conforme a posição do ponto de montagem. No toque, a divisão das peças usa o mesmo evento de clique do teclado. O estado é lido de `data-split` a cada quadro, sem atualizar componentes React a cada passo.

O tempo é calculado pelo intervalo entre quadros, limitado a 50 ms. O alvo temporal é próximo de 60 quadros por segundo no desktop e 30 em telas pequenas ou de ponteiro impreciso. Esses limites são objetivos de desenho. A taxa efetiva depende da GPU e da frequência da tela. A densidade de pixels é limitada a 1,8 e 1,35, respectivamente.

`activate` cancela o próximo quadro ao sair das duas áreas ou ocultar o documento. A limpeza devolvida por `mountScene` remove observadores, ouvintes, materiais, geometria, renderizador e canvas. A perda do contexto retira `data-live`, expondo o SVG. A restauração permite que o renderizador volte no próximo quadro válido.

## Testar e ajustar

- Inspecione `.cube-slot[data-live]` depois de mover o mouse. Clique no cubo e observe a troca entre uma casca e oito partes. Role até competências e procure o mesmo canvas.
- Para ajustar a altura em relação à mão, altere `top` e `left` de `.crystal`. Para ajustar a perspectiva, altere a câmera e confirme que todos os vértices cabem no quadrado.
- Rode `npm test -- --grep "WebGL"` para verificar contexto indisponível, perda simulada com `WEBGL_lose_context`, recuperação, mudança de seção e pausa.
- Com a preferência de movimento reduzido ou sem WebGL 2, o botão continua alternando entre uma e oito figuras SVG. A navegação e a leitura não dependem do contexto gráfico.
