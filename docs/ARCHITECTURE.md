# Arquitetura

## Do conteúdo ao HTML

1. `src/data/profile.ts` centraliza os dados públicos. `projects.ts` contém registros tipados e ordenados. `art.ts` relaciona cada desenho a um arquivo, título e descrição.
2. `src/server.tsx` exporta `render(path)`. O React monta a mesma árvore da interface com `StaticRouter` e devolve uma string para a rota pedida.
3. `scripts/pages.mjs` lê o HTML que o Vite produziu, injeta o resultado e preenche metadados com `metadata(path, 'pt')`. A saída do renderizador fica em `.cache/server`. Somente `dist` precisa ir para o servidor público.
4. `main.tsx` compara a rota solicitada com `data-page` no elemento raiz. Se o HTML corresponde ao endereço e ao português, `hydrateRoot` conecta eventos aos elementos existentes. Se o visitante salvou inglês, entrou por um endereço desconhecido ou usa o servidor de desenvolvimento, `createRoot` monta a árvore adequada.
5. `BrowserRouter` assume as trocas de página. `App` apresenta `Header` e `Contact` ao redor da rota. A navegação por hash procura o elemento, transfere o foco e compensa o cabeçalho com `scroll-padding-top`. O navegador preserva a rolagem ao voltar sem hash.

## Responsabilidades

| Módulo | Decisão |
| --- | --- |
| `App.tsx` | Controla tema e escolhe a página. O array de projetos cria as rotas dos estudos de caso. |
| `Header.tsx` | Detecta a seção visível. Usa diálogo nativo no celular e fecha ao seguir uma âncora. |
| `Hero.tsx` | Compõe arte transparente, SVG de fundo, tipografia HTML, cubo e três links diretos. |
| `Projects.tsx` | Reaproveita visual, tecnologias e links entre home, arquivo e estudos. |
| `Case.tsx` | Usa campos do estudo para montar o artigo. Mostra evidências do AURA e HEMEC ou o diagrama do CaféSerra. |
| `Gallery.tsx` | Contém a galeria e o diálogo de imagens usado também nos estudos. |
| `About.tsx` | Reúne apresentação, experiências técnicas e percurso pessoal. |
| `useMotion.ts` | Coordena mídia reduzida, pausa e descarte dos dois módulos carregados após interação. |

## Estado e idioma

Cada interação pequena tem um dono. O índice da imagem fica no diálogo, a categoria selecionada na galeria, a competência aberta no acordeão e a branch no diagrama. Os dados de um projeto são props. O desenho somente lê a preferência de idioma por meio de `useLocale`. Não há um armazenamento global de estado de negócio.

O script curto no início de `index.html` lê as preferências antes do CSS. As chaves são `santoni.theme`, `santoni.language` e `santoni.paused`. Leituras e gravações toleram ambientes sem armazenamento persistente. A primeira visita usa PT-BR e escuro. O visitante escolhe EN no cabeçalho. `i18next` mantém as duas tabelas de interface em memória. Conteúdo extenso usa pares tipados com `copy(pt, en)`. O inglês usa o mesmo endereço e os metadados mudam no navegador. O HTML que os robôs recebem está em português.

## Estratégia de carga

- As fontes locais usam WOFF2. A de títulos e a de leitura são pré-carregadas. A imagem principal usa prioridade alta, largura e altura explícitas e quatro tamanhos.
- O SVG do cubo já aparece no primeiro HTML. Um movimento do ponteiro, toque, rolagem ou tecla inicia importações separadas de Three.js e GSAP. As dependências de build e de teste não entram no código da interface.
- Os desenhos e as capturas usam carregamento nativo sob demanda. A versão ampliada é pedida quando o diálogo precisa dela. O navegador decide quão cedo começa a carregar imagens próximas à tela.
- O renderizador 3D é único e acompanha o elemento visível. O controle de animação fica fora do ciclo de renderização React.
- A compilação é independente da rede depois da instalação. As únicas saídas para outros sites durante a visita são links externos acionados pelo usuário.

## Ao criar uma rota

Adicione a rota no React e em `paths` de `src/app/meta.ts`, dê a ela título e descrição nos dois idiomas e confira a saída correspondente em `dist`. A lista de projetos já alimenta rotas e metadados automaticamente. Teste o link a partir da home, a atualização direta e a navegação de volta. Inclua a página em `tests/portfolio.spec.ts` e no roteiro de capturas.
