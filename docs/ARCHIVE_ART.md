# Capas dos projetos secundários

As cinco composições foram criadas para a v0.2.0 com SVG e assistência de IA. Duas delas incorporam capturas reais que Gabriel autorizou a usar neste portfólio. As demais ilustram conceitos verificáveis. Os desenhos das capas ficam separados da galeria autoral.

## O que cada imagem mostra

- **Web Development Labs** (`labs`). A janela e o celular emolduram o [catálogo no computador](https://github.com/GabbeSant/web-development-labs-DevWeb/blob/7c727911564213a2e1963809006446a3651c4610/docs/screenshots/catalogo.png) e a [versão móvel escura](https://github.com/GabbeSant/web-development-labs-DevWeb/blob/7c727911564213a2e1963809006446a3651c4610/docs/screenshots/catalogo-escuro.png). O ponteiro amarelo e as molduras são elementos editoriais. As telas mostram o catálogo reorganizado com apoio de IA. Os exercícios originais ficam no modo legado.
- **Python** (`python`). O gráfico interpreta o [exercício 03 de média aritmética](https://github.com/GabbeSant/Lista-de-Exercicios-python/blob/a72827717b88f884047b52fef812311cc9dfdaf5/exercicios/02_repeticao/03_media.ipynb). As barras têm alturas proporcionais a 2, 4, 6 e 8. O traço horizontal marca a média 5. O pequeno trecho de Python vem da solução com `sum` e `len`. O resultado foi calculado para a ilustração.
- **ETEGAMES** (`etegames`). A carteira, o controle e os cartuchos representam uma compra e a inclusão de um jogo na biblioteca. O [controlador](https://github.com/GabbeSant/ETEGAMES-PROJETO-Backend/blob/52791109cb96cc9a384747b6b98c34fcf4c3b27a/src/main/java/br/edu/ete/controller/CompraController.java) define o caminho `POST /api/compras/{jogoId}` e o código de sucesso `201`. O [serviço](https://github.com/GabbeSant/ETEGAMES-PROJETO-Backend/blob/52791109cb96cc9a384747b6b98c34fcf4c3b27a/src/main/java/br/edu/ete/service/CompraService.java) verifica o saldo e a duplicidade. A composição ilustra a API sem atribuir uma interface gráfica ao projeto.
- **RonaldoV4** (`ronaldo`). O esquema conceitual parte do relato de Gabriel sobre o laboratório de sequenciamento e classificação com CLP Rockwell. O pórtico, os volumes, a saída lateral e as cores ajudam a visualizar a ideia. A disposição é ilustrativa e não documenta as dimensões ou a operação da máquina real.
- **SMART 4.0** (`smart`). O monitor contém um recorte de uma [captura da Sprint 3 do grupo](https://github.com/GabbeSant/smart40-expedicao-oee/blob/935a3e47f9bb1853060f02a221b3c169b728669e/docs/estabilizacao-sprint3/evidencias/refinamento-visual/depois-desktop.png). O cabeçalho original identifica **dados sintéticos, sem conexão com a bancada**. O arquivo local `oee.png` usa a região de 1.440 × 890 px iniciada em (0, 192). O recorte exclui o entorno de teste e o histórico de operadores. A caixa de expedição foi desenhada para a capa. Os indicadores pertencem à demonstração da equipe e a participação de Gabriel foi pontual.

Os títulos e dados em português dentro das capturas preservam a interface de origem. As descrições alternativas são bilíngues em `src/data/projects.ts`. A consulta aos repositórios foi somente de leitura. Nenhum código externo, equipamento ou serviço industrial foi acionado.

## Editar e gerar

As matrizes estão em `art-sources/archive/`. Cada SVG usa uma prancheta 960 × 540. As três imagens PNG referenciadas pelas matrizes ficam ao lado delas. Esses arquivos não entram na build do navegador.

Com as dependências do portfólio instaladas e o mesmo Chrome usado pelo Playwright, execute na raiz do projeto.

```sh
node scripts/archive-art.mjs
```

Para gerar apenas duas capas, por exemplo, use `node scripts/archive-art.mjs labs smart`. O script lê recursos locais, insere as imagens e a fonte Anton, renderiza os SVGs no Chromium com escala 2 em contexto offline e reduz as capturas com Sharp. A variável `PW_CHANNEL` permite selecionar o Chromium do Playwright. Confira sempre o resultado visual, sobretudo as quebras e o espaçamento da fonte monoespaçada do sistema.

A saída em `public/artwork/projects` usa WebP com proporção 16∶9. As cinco versões de 480 × 270 somam 133.288 bytes e as cinco de 960 × 540 somam 344.866 bytes nesta geração. A interface escolhe uma variante por capa com `srcSet` e `sizes`. Para adicionar outra, inclua a matriz e o identificador na lista `covers` do script, gere as duas larguras e atualize o campo `cover` no registro do projeto.
