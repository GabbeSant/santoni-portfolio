# Mapa de manutenção · 0.3.1 Final Touches

Caminhos relativos a src, salvo indicação. Testes em tests na raiz.

| Área | Componentes e dados | Estilos | Teste |
| --- | --- | --- | --- |
| Rotas e HTML | main.tsx, app/App.tsx, app/meta.ts, server.tsx, scripts/pages.mjs na raiz | base.css | portfolio.spec.ts · documentos |
| Capa e trajetória | components/Hero, About, Contact, data/profile, i18n.ts | cover.css, content.css | test:smoke |
| Cristal e grade | three/Crystal, scene, components/Skills, Tech, data/technologies, public/technology.svg na raiz | three/crystal.css, skills.css | test:skills e filtro cubo WebGL |
| Projetos e evidências | components/Projects, ProjectCard, ProjectArt, pages/Catalog, Case, data/projects | projects.css, pages.css, content.css | explore.spec.ts · cinco projetos e catálogo |
| Galeria e ampliação | components/Gallery, data/art, vite.config.ts na raiz, Lightbox compartilhado com Case | pages.css | test:gallery |

CSS em src/styles, exceto three. Imagens em public/artwork e origens em [ASSETS](ASSETS.md). O build gera dist. Playwright usa o preview ou BASE_URL. Para reutilizar uma prévia já ativa no PowerShell, defina `$env:BASE_URL='http://localhost:4173'` conforme a URL em uso.

A grade tem 35 competências. A build e a pré-renderização usam 9 obras. O servidor de desenvolvimento habilita 14 quando encontra os dez WebP privados. Para testar a revisão local, aponte BASE_URL para o servidor de desenvolvimento e defina TEST_LOCAL_STUDIES=1 apenas nessa execução de test:gallery ou test:skills.
