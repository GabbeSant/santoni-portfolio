# Guia de estudo para Gabriel

O objetivo deste roteiro é conseguir abrir o código, prever o efeito de uma mudança, testá-la e explicar a escolha numa entrevista. Comece com o navegador e o editor lado a lado. Faça uma modificação por vez e volte ao estado anterior depois de cada exercício.

## 1. Siga um clique

Abra a página inicial com `npm run dev`. Em `src/components/Hero.tsx` encontre `ProjectStrip`. Cada item nasce de `projects.map`. Siga a expressão `'/projects/' + project.slug` até `src/app/App.tsx`. Lá, o mesmo conjunto de dados gera um `Route` por projeto. O React Router seleciona o artigo, e `Case` recebe o projeto por props.

**Experimento.** Troque a descrição em português do AURA no arquivo `src/data/projects.ts`. Veja em quais páginas o parágrafo mudou. Troque para inglês. A diferença mostra por que nome, URL, stack e texto ficam centralizados, enquanto o layout pertence a cada componente.

**Para explicar.** Props carregam informações do componente pai para o filho. A mesma matéria pode ter uma abertura curta na home e um artigo longo em outra rota. O código reaproveita os dados e o componente visual, e cada contexto decide o que exibir.

## 2. Use o compilador para descobrir o contrato

Em `src/data/profile.ts` existe este trecho.

```ts
export type Language = 'pt' | 'en'
export function copy(pt: string, en: string) {
  return { pt, en }
}
export type Copy = ReturnType<typeof copy>
```

`Language` é uma união de literais. Em `project.description[lang]`, o compilador sabe que a chave existe no objeto que `copy` construiu. `ReturnType` evita duplicar a descrição desse objeto. `Project` exige um papel individual e distingue o link de interface, que é opcional.

**Experimento.** Em uma cópia do arquivo, omita o segundo argumento de um texto e rode `npm run typecheck`. Depois use um slug fora da união permitida. Leia a primeira mensagem de erro em cada situação. Reponha o código antes de continuar.

## 3. Compare estado, referência e efeito

Abra `src/three/Crystal.tsx`. Observe como a interação do botão cabe em duas linhas de responsabilidade diferente.

```tsx
const [split, setSplit] = useState(pieces)
// No botão
onClick={() => setSplit((s) => !s)}
```

`useState` guarda a decisão do usuário. O atualizador funcional recebe o valor anterior, inclusive se o React agrupar cliques. O JSX transfere o resultado para `data-split` e muda o nome acessível da ação. O renderizador consulta o dado e interpola a mudança.

Em `Gallery.tsx`, `useRef` guarda o elemento de diálogo. Chamar `showModal()` precisa da referência ao elemento real. O efeito abre o diálogo após a montagem. O navegador mantém o foco dentro dele enquanto está aberto. No fechamento, o evento `close` informa ao React que já pode desmontá-lo. Remover a árvore antes desse evento fazia o foco se perder, um problema encontrado durante os testes.

Em `App.tsx`, `useLayoutEffect` ajusta foco e posição ao navegar. Ele é executado antes de o navegador pintar a alteração. `useEffect` atualiza título e metadados e acompanha recursos que duram enquanto a página existe. Um efeito que cria um observador ou ouvinte deve devolver uma função para desfazer essa inscrição.

**Experimento.** Abra a galeria, use as setas para passar do último desenho ao primeiro e procure a operação de resto em `advance`. Explique por que somar o tamanho da lista é importante ao voltar a partir de zero.

## 4. Reconstrua a composição

Desative no inspetor a transformação de `.hero-title span`. Depois oculte o SVG de `CoverPrint` e, por último, a imagem do personagem. Observe o espaço que cada camada ocupa. O texto é HTML selecionável. A posição absoluta da arte deixa a coluna de leitura determinar a hierarquia. No celular a ilustração volta ao fluxo depois das ações.

Experimente alterar `--accent` em `src/styles/base.css`. Verifique os dois temas e o contraste. Mude a largura com o inspetor aberto e procure o ponto em que a versão para celular assume. Use `npm test -- --grep "capa, imagens"` para repetir as verificações de largura.

## 5. Desmonte o cubo

Entre em `src/three/scene.ts`. O renderizador escreve no canvas. A câmera define o enquadramento. O grupo reúne os objetos. A geometria define a caixa, e o material decide a cor de cada pixel. As três instâncias de `ShaderMaterial` compartilham o relógio e o identificador da seção.

```ts
const dt = Math.min(elapsed / 1000, 0.05)
time.value += dt
```

`elapsed` vem em milissegundos. A divisão converte para segundos, e o limite evita um salto grande quando o sistema demora a entregar um quadro. A senoide do movimento vertical usa esse tempo. O React não precisa recriar o componente para fazer o cubo flutuar.

A expressão que separa as oito peças usa três bits do índice. Para o índice 5, a representação binária é 101. Lendo do bit menos significativo para o mais significativo, obtemos X positivo, Y negativo e Z positivo. Confira com a linha real.

```ts
const rx = i & 1 ? a : -a
const ry = i & 2 ? a : -a
const rz = i & 4 ? a : -a
```

**Experimento.** Faça uma tabela com as oito combinações. Altere localmente o deslocamento de `0.19` para `0.1` e observe a distância entre peças. Em `glass.ts` mude apenas o vetor de cor `cyan`. Identifique quais faces mudam quando a câmera vê o cubo de lado. Depois restaure os valores.

## 6. Observe o custo da animação

Abra a aba de rede com o cache desativado. Recarregue a página sem mover o ponteiro. Em seguida pressione Tab. Os módulos de cena e revelação entram sob demanda. Em `src/animations/reveal.ts`, `gsap.context` reúne as animações para limpeza. A posição do gatilho é calculada em relação à viewport real.

**Experimento.** No inspetor, simule `prefers-reduced-motion: reduce` e recarregue. O botão do cubo ainda funciona. Compare a lista de arquivos baixados e repita com a preferência normal. Use o painel de desempenho para separar trabalho de JavaScript, cálculo de layout e composição da imagem. Leia [o relatório](QA_REPORT.md) antes de comparar medições feitas em máquinas diferentes.

## 7. Entenda a publicação

Rode `npm run build` e abra `dist/projects/aura.html` no editor. Localize o título, a descrição e o nome da Nocti. Eles já estão no documento antes de executar JavaScript. A hidratação conecta o HTML aos componentes. Em seguida use `npm run preview` e atualize a rota no navegador. Teste `/artwork` e um endereço inexistente.

**Exercício final.** Adicione ao arquivo um trabalho real que você saiba apresentar. Inclua a tradução e um link confirmado. Ajuste o teste para verificar o nome e a URL. Rode lint, build e a suíte inteira. Em seguida explique para outra pessoa onde o dado entra, onde é exibido e o que o teste protege.

## 8. Acompanhe a escolha de Java

Localize a entrada `java` em `src/data/technologies.ts`. O TypeScript usa `keyof typeof skills` para obter os nomes das chaves. Experimente escrever `'jvaa'` na stack do ETEGAMES e rode `npm run typecheck`. Corrija o erro antes de prosseguir. O tipo de uma tecnologia vem dos dados e dispensa uma segunda lista de nomes.

Agora siga `relatedProjects('java')` em `src/data/projects.ts`. A função percorre oito trabalhos e verifica se a lista de cada um inclui o ID. Percorra mentalmente o mesmo caminho para Python. O helper `allTechnologies` inclui o primeiro backend do HEMEC. O catálogo pode mostrar tecnologias usadas pelo grupo. A ficha de uma competência deve explicar o alcance da contribuição pessoal.

No componente `Skills`, os estados `filter` e `active` guardam a escolha. A lista visível e as contagens são calculadas a partir deles. Quando o filtro muda, o primeiro item da nova lista fica ativo. Pressione a seta direita em React. O foco, o botão marcado, a ficha e o símbolo no cristal devem passar juntos para Java. Tab permite sair da grade.

## 9. Faça a URL explicar a tela

Abra `/projects?tech=java&view=list`. Em `Catalog.tsx`, encontre a filtragem por tecnologia e texto. O filtro por categoria é aplicado depois para que os números de outras categorias continuem úteis. Busque `etegames` e verifique a URL. Abra o diálogo e feche com Escape. O botão original recebe o foco de volta. Pesquise uma palavra inexistente e limpe os filtros.

Observe a união discriminada em `WorkItem`. Quando `work.kind === 'case'`, TypeScript sabe que existe um artigo. Quando o valor é `archive`, o código pode ler `cover` e `detail`. Isso substitui a leitura de posições numéricas da v0.1.

## 10. Meça o que acontece depois da primeira pintura

O React repassa o ID ao cristal por atributos do botão. O renderizador lê esses valores, interpola a luz e atualiza uma textura quando a seleção muda. Uma troca rápida pode concluir a decodificação de um ícone antigo depois da seleção atual. Encontre a comparação com `requested` em `emblem.ts` que impede essa troca indevida.

Em `scene.ts`, siga `activate` ao rolar para fora das duas áreas. Compare cancelar o próximo quadro com liberar recursos ao sair da página. Rode `node scripts/webgl.mjs` depois da build e leia `.qa/webgl.json`. Compare geometria, texturas, chamadas por quadro e contagens após cada descarte. Um aumento do heap em poucas amostras pede um teste mais longo antes de concluir que existe vazamento.

Rode `npm test -- tests/explore.spec.ts`. A suíte percorre as categorias, mede os desenhos SVG, verifica foco e associações, confirma a ordem do arquivo e combina filtros e idioma. O teste de documentos em `tests/portfolio.spec.ts` busca HTML antes da hidratação para encontrar âncoras ausentes. Como exercício, altere temporariamente um ID no SVG e observe qual verificação detecta o problema.

## Perguntas de entrevista

| Pergunta | Pontos para demonstrar no código |
| --- | --- |
| Por que pré-renderizar um portfólio? | Mostre `server.tsx` e o título de um artigo em `dist`. Explique o ganho para compartilhamento e a necessidade de novo build ao editar conteúdo. |
| Quando usar estado ou referência? | Compare o índice visível da imagem com a referência ao diálogo. |
| Por que manter um só canvas? | Explique o custo de contextos, o reuso da geometria e a transferência entre áreas observadas. |
| O que acontece se o WebGL falhar? | Descreva a primeira pintura SVG e a perda e restauração do contexto. Rode o teste correspondente. |
| Como impedir que uma animação atrapalhe o usuário? | Mostre a preferência do sistema, a pausa, o foco visível e a limpeza dos gatilhos. |
| Como você avaliou a velocidade? | Separe as métricas do laboratório dos dados de uso real. Explique o impacto das imagens e das importações sob demanda. |
| Qual trabalho foi individual? | Use o desenho da Nocti e os commits confirmados de HEMEC e CaféSerra. Distinga as entregas da equipe e o uso de IA em modelagem e neste portfólio. |

Para estudar com honestidade, apresente a construção assistida por IA e demonstre as alterações que já consegue executar e justificar sozinho.
