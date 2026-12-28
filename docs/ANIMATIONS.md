# Movimento e navegação

## Entrada em camadas

A sequência inicial é uma composição de animações CSS em `cover.css`. No desktop, `headline-in` desloca o título diagonalmente e abre a máscara em cerca de 630 ms. A segunda linha começa 70 ms depois. `fly-in` aproxima a profissão e as ações com atrasos de 140 e 210 ms. Os links continuam disponíveis durante a sequência.

O ilustrador pode mudar a imagem sem recriar uma timeline. A ilustração tem uma caixa de proporção estável e fica visível desde a primeira pintura. A movimentação contínua pertence ao cristal e aos prismas. No celular, o pôster entra estático para reduzir composição de camadas e deixar o primeiro toque disponível.

## ScrollTrigger

Após interação, `src/animations/reveal.ts` registra o plugin e cria um contexto GSAP para a página. Os elementos com `data-reveal` que já estão na área visível são ignorados. Para os demais, a animação parte de um deslocamento de 30 px e termina quando o elemento entra na janela. O gatilho dispara quando o topo cruza 98% da altura da tela. Cada revelação dura 560 ms e usa `power3.out`.

A animação termina removendo a transformação temporária. A inclinação original continua no CSS. Ao navegar ou pausar, `context.revert()` desfaz os efeitos e remove os gatilhos daquele contexto. Não há fixação de seções nem substituição da rolagem nativa.

## Estados e interação

`drift` movimenta os prismas menores. `shine` anima os brilhos. `levitate` sustenta o cristal SVG da capa até o canvas assumir. Um observador de interseção adiciona `.offscreen` ao pôster ao sair de cena e pausa as animações CSS. A mudança de estudo troca a chave do artigo e repete a entrada curta `page-in`.

Links e botões usam transições entre estados. Filtros, tecnologia ativa e ouriço usam `aria-pressed`. O cubo muda a descrição da ação. O foco de teclado permanece visível.

Na v0.2.0, `select-skill` desloca a nova ficha e os itens que entram em 6 px por 230 ms. A grade mantém os botões que continuam na lista. A animação da ficha usa a chave da tecnologia. O cristal fica fora desse trecho, preservando o mesmo canvas. O shader interpola cor e posição. A aproximação da face dura 420 ms. O diálogo de projeto usa a entrada `page-in` de 240 ms e fecha imediatamente.

Com movimento reduzido ou pausa, a seleção continua atualizando a composição SVG, os textos e os links. A mudança de linha da ficha no celular ocorre pelo grid. Quando a seleção sair da janela, a interface reposiciona o botão sem rolagem animada.

## Como alterar e conferir

1. Para mudar a sensação dos botões, ajuste `--fast` e `--ease` em `base.css`. A curva padrão começa rápido e desacelera até a posição de repouso.
2. Para uma nova revelação, aplique `data-reveal` ao elemento em JSX. Prefira um contêiner com dimensões definidas. Evite esconder texto com opacidade inicial zero.
3. Para antecipar um gatilho, aumente a porcentagem em `start`. Para disparar mais tarde, diminua a porcentagem.
4. Use o botão de pausa no canto inferior. A preferência é salva, o renderizador é descartado e os elementos mantêm seu estado estático. A preferência do sistema por movimento reduzido tem precedência e oculta o botão.
5. Recarregue a página com movimento reduzido, navegue por Tab e abra uma imagem. Escape deve devolver o foco à miniatura. Os testes repetem esse percurso.
