# Gabriel Santoni · Portfólio 0.3.1

**Final Touches** reúne trajetória, arte, competências e oito projetos. Comece pelo [estado atual](docs/CURRENT_STATE.md), pelo [histórico de mudanças](CHANGELOG.md) ou pelo [guia de estudo](docs/STUDY_GUIDE.md).

Site pessoal de Gabriel Santoni Espindola, desenvolvedor de software e estudante de Análise e Desenvolvimento de Sistemas em São Paulo. A capa usa o gesto da mão para apresentar um cubo interativo. O objeto volta em peças na seção de competências. As três matérias principais seguem a ordem AURA, HEMEC e CaféSerra.

[Desktop](docs/screenshots/desktop.jpg) · [Celular](docs/screenshots/mobile.jpg) · [Tema claro em inglês](docs/screenshots/light-en.jpg) · [Página inteira](docs/screenshots/home.jpg)

![Capa com a ilustração provisória de Gabriel e o cubo](docs/screenshots/desktop.jpg)

![Tecnologias, cristal e evidências da interface React](docs/screenshots/skills.jpg)

[Competências no celular](docs/screenshots/skills-mobile.jpg) · [Outros projetos](docs/screenshots/archive.jpg) · [ETEGAMES](docs/screenshots/project-detail.jpg) · [Catálogo](docs/screenshots/projects.jpg) · [Lista filtrada](docs/screenshots/projects-list.jpg)

## Executar

Use Node.js 22.14 ou superior, preferencialmente 24, e npm. No Windows, se o PowerShell bloquear scripts do npm, use `npm.cmd`. Partindo da raiz do projeto, rode os comandos abaixo.

```sh
npm ci
npm run dev
```

Abra o endereço impresso pelo Vite, normalmente [localhost na porta 5173](http://localhost:5173). Não há backend, banco de dados, chaves ou serviços externos obrigatórios. Ao receber a pasta com `node_modules` instalado, pode iniciar por `npm run dev`.

## Conferir uma entrega

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run preview
```

O build verifica o TypeScript em modo estrito, compila os arquivos do navegador, cria um renderizador temporário e gera sete documentos HTML em `dist/`. O comando `npm run typecheck` roda só a verificação de tipos.

Os testes usam Google Chrome instalado e sobem a prévia local se necessário. Para usar Chromium do Playwright, rode `npx playwright install chromium` e, no PowerShell, defina `$env:PW_CHANNEL = 'chromium'`. Para apontar a suíte a outra prévia da mesma build, use `BASE_URL`. Mais detalhes em [QA](docs/QA_REPORT.md).

`npm run captures` usa a build para atualizar as capturas em `docs/screenshots/` e `public/social.jpg`. Depois de trocar a imagem de compartilhamento, gere a build novamente. `node scripts/art.mjs` recria as variações dos três recursos provisórios e as miniaturas das ilustrações do acervo local.

## O que explorar

- `/` reúne capa, apresentação, projetos, competências, história, arte e contato. Clique no cubo ou use Enter. Clique no ouriço no final da página.
- `/#skills` reúne 35 competências. Escolha uma categoria, use as setas na grade e siga os links da ficha. O cristal acompanha a escolha.
- `/#archive` apresenta os cinco trabalhos adicionais. Abra os detalhes sem sair da página.
- `/projects` filtra os oito trabalhos por área, tecnologia e texto. Experimente `/projects?tech=java&view=list`.
- `/projects/aura` acompanha o desenho da Nocti até o protótipo e o aplicativo.
- `/projects/hemec` mostra a evolução arquitetural e três telas reais da demonstração.
- `/projects/cafeserra` permite percorrer o pipeline em dois ambientes. O diagrama é local e não inicia deploy.
- `/artwork` exibe 9 obras em produção e 14 no desenvolvimento com os arquivos privados presentes. A ampliação aceita setas e Escape. Os cinco estudos de 10 MINUTES. ficam restritos à revisão local.
- `/404` mostra o estado de endereço desconhecido.

A interface começa em português brasileiro e tema escuro. Idioma, tema e pausa são persistidos quando o navegador permite. Movimento reduzido e ausência de WebGL mantêm uma alternativa em SVG.

## Tecnologia e pastas

React 19, TypeScript, Vite, React Router, i18next, CSS, Three.js e GSAP com ScrollTrigger compõem o site. ESLint, Playwright, axe, Lighthouse e Sharp apoiam a entrega.

| Caminho | Responsabilidade |
| --- | --- |
| `src/app` | Estado global da interface, navegação, metadados e ciclo de vida do movimento |
| `src/components` e `src/pages` | Composição, conteúdo visual e leituras individuais |
| `src/data` e `src/i18n.ts` | Perfil, projetos, acervo e textos bilíngues |
| `src/three` e `src/animations` | Cena, shaders e animações sob demanda |
| `src/styles` | Tokens, capa, seções, páginas e diálogos |
| `public` | Recursos distribuídos com o site |
| `references` e `art-sources` | Materiais fornecidos e originais provisórios, fora da build |
| `scripts` e `tests` | Pré-renderização, recursos, capturas e testes |

## Publicar quando autorizado

A configuração [vercel.json](vercel.json) usa Vite, `npm run build`, saída `dist` e URLs limpas. Para a publicação, importe o projeto na Vercel, selecione a raiz desta pasta e use Node 24. Confira na prévia o acesso direto e a atualização de `/projects/hemec` e de um endereço inexistente. O site usa arquivos HTML por rota e um `404.html` próprio. Evite uma regra global que converta todos os endereços em `index.html`, pois ela esconderia os metadados das páginas e o erro HTTP.

Quando houver domínio confirmado, defina `VITE_SITE_URL` como a origem HTTPS, sem caminho, e refaça o build. Ele gera URLs canônicas, endereço absoluto da imagem social, `sitemap.xml` e sua referência em `robots.txt`. Sem domínio, a imagem tem caminho relativo e a prévia social depende do leitor. Referência técnica em [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite).

Também é possível usar um serviço estático como Render. Publique apenas `dist`, com suporte a URLs sem extensão ou regras que apontem cada uma das rotas para seu próprio `.html` e usem `404.html` para o restante. Não há funções de servidor em produção.

## Manutenção

Confira [conteúdo](docs/CONTENT_GUIDE.md), [origem e troca das artes](docs/ASSETS.md), [arquitetura](docs/ARCHITECTURE.md), [sistema visual](docs/DESIGN_SYSTEM.md), [Three.js](docs/THREE_JS.md), [animações](docs/ANIMATIONS.md) e [guia de estudo](docs/STUDY_GUIDE.md).

O contato usa GitHub e LinkedIn. Para ativar os canais opcionais, defina `VITE_CONTACT_EMAIL` em `.env.local` e coloque o documento em `public/curriculo.pdf`. Cada opção funciona de forma independente. Reinicie o Vite ou refaça a build. Faltam e-mail profissional, currículo e domínio. As ilustrações provisórias de Gabriel, do ouriço e do café foram geradas por IA. Veja origens e créditos da galeria em [ASSETS](docs/ASSETS.md).
