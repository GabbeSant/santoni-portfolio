# Santoni 0.2.0 · Show Your Work

Relatório de entrega de 28 de dezembro de 2026. [Histórico de alterações](../CHANGELOG.md) · [Validação completa](QA_REPORT.md) · [Guia de estudo](STUDY_GUIDE.md)

## 1. Resumo executivo

A nova edição apresenta 30 competências em dois idiomas e conecta a escolha de uma ferramenta aos trabalhos que a contextualizam. O catálogo permite encontrar e compartilhar uma seleção dos oito projetos. A capa mantém a ilustração e o cristal, com um convite para falar sobre estágio, vagas júnior e freelance.

![Capa atual](screenshots/desktop.jpg)

## 2. Diferenças em relação à v0.1

| Área | Antes | Agora |
| --- | --- | --- |
| Competências | [Uma categoria aberta](screenshots/v0.1/1440-skills.jpg) | [Grade, cristal e evidências](screenshots/skills.jpg) |
| Projetos adicionais | [Cinco linhas](screenshots/v0.1/1440-other.jpg) | [Cinco capas e detalhes](screenshots/archive.jpg) |
| Catálogo | [Repetição da home](screenshots/v0.1/390-catalog.jpg) | [Busca e filtros em grade](screenshots/projects.jpg) ou [lista](screenshots/projects-list.jpg) |
| Celular | [Competências no tema claro](screenshots/v0.1/390-en-light.jpg) | [Ficha contextual e duas linhas prioritárias](screenshots/skills-mobile.jpg) |

A auditoria inicial encontrou a branch de trabalho limpa, sem AGENTS.md. As referências gráficas estavam no repositório. O anexo trazia o briefing em texto. A edição preserva a ordem dos destaques, a galeria, a trajetória, a página 404 e a pré-renderização.

## 3. Arquivos criados e alterados

- Novos componentes e dados em `src/data/technologies.ts`, `src/components/Skills.tsx`, `ProjectArt.tsx`, `ProjectCard.tsx`, `Tech.tsx` e `src/pages/Catalog.tsx`. Novos estilos em `src/styles/skills.css` e `projects.css`. O cristal recebeu `src/three/emblem.ts` e `crystal.css`.
- A integração atualizou os manifestos npm, `vite.config.ts`, a entrada, a navegação, os metadados, o perfil, projetos, hero, contato, gráficos, artigos, estilos de base e a cena. A versão declarada no pacote original era 1.0.0. O pacote e o lockfile agora seguem a versão editorial 0.2.0.
- Recursos em `art-sources/archive`, `public/artwork/projects`, `public/technology.svg`, `public/licenses` e `public/social.jpg`. Testes em `tests/portfolio.spec.ts` e `tests/explore.spec.ts`. Rotinas em `scripts/archive-art.mjs`, `captures.mjs`, `webgl.mjs` e `lighthouse.mjs`.
- README, changelog, guias, inventário de capas, capturas e resultados em JSON acompanham a implementação. A referência inicial é o commit local `3f1c00c`. Parte da evolução já estava em `0afa8b3` na retomada. As alterações de conclusão permanecem locais.

## 4. Competências

Na prática começa com React, Java, Python, Docker e AWS. Os filtros separam front-end, back-end, dados, cloud e DevOps, automação e criatividade. A grade usa setas, Home e End. A ficha contextual distingue autoria, trabalho em equipe, laboratório, estudo e desenvolvimento assistido por IA. O painel OFX é uma referência de leitura de Flask. A primeira fase do HEMEC consta separadamente da atual. Não há avaliações numéricas de domínio.

![Na prática com React](screenshots/skills.jpg)

## 5. Three.js

O canvas que começa na capa é transferido para a área visível. A geometria e os materiais são reutilizados. A escolha de tecnologia altera a luz, a disposição e o símbolo da peça central. A composição SVG responde à seleção quando há pausa, movimento reduzido ou indisponibilidade de WebGL. Veja o [filtro de back-end](screenshots/skills-backend.jpg) e o [ciclo da cena](THREE_JS.md).

## 6. Recursos gráficos

Foram integrados 39 símbolos em um sprite local, cinco pares de capas WebP em 480 e 960 px e matrizes editáveis. A [procedência dos gráficos](ASSETS.md) e a [origem de cada capa](ARCHIVE_ART.md) identificam referências, licenças, escopo das capturas e assistência de IA.

## 7. Apresentação dos projetos

AURA, HEMEC e CaféSerra mantêm estudos de caso próprios. Web Development Labs apresenta telas do catálogo. Python ilustra o cálculo de uma média. ETEGAMES mostra a lógica da compra na API. RonaldoV4 tem um desenho conceitual da estação e não oferece repositório sem confirmação. SMART 4.0 mostra o painel da equipe com dados sintéticos e atribuição limitada. O [diálogo do ETEGAMES](screenshots/project-detail.jpg) exemplifica os detalhes locais.

![Cinco trabalhos do arquivo](screenshots/archive.jpg)

## 8. Filtros e navegação

A rota `/projects?category=backend&tech=java&view=list` abre a seleção em lista. A pesquisa usa `q`, ignora acentos e diferencia as traduções conforme o idioma. O filtro por categoria é aplicado depois da tecnologia e da busca. Limpar mantém o modo de visualização. Abrir um estudo pelo catálogo permite voltar à seleção. Os detalhes do arquivo fecham com Escape e devolvem o foco.

## 9. Melhorias adicionais

O cabeçalho dá acesso direto às competências. A disponibilidade conduz ao contato. A consulta ao catálogo preserva o foco de digitação. A área de toque do cristal foi isolada. O retorno do estudo de caso preserva os filtros. A publicação continua estática, sem dependência da API do GitHub.

## 10. Testes

Lint, TypeScript, build, sete páginas pré-renderizadas e capturas concluídos. **39 de 39 testes Playwright passaram**. Quinze análises axe não apontaram violações nas regras selecionadas. O teste adicional de contato usou uma área de transferência simulada. Consulte [cenários, ambiente e limitações](QA_REPORT.md).

## 11. Métricas comparadas

Medianas de três execuções por perfil sem interação. A referência histórica da v0.1 também foi conferida com uma medição adicional. O [relatório técnico](QA_REPORT.md) detalha as amostras, inclusive uma nota isolada de 93 no desktop.

| Medida | v0.1 celular | v0.2 celular | v0.1 desktop | v0.2 desktop |
| --- | ---: | ---: | ---: | ---: |
| Desempenho | 98 | 98 | 98 | 100 |
| Acessibilidade, boas práticas e SEO | 100 cada | 100 cada | 100 cada | 100 cada |
| LCP | 2,26 s | 2,34 s | 0,61 s | 0,69 s |
| CLS | 0 | 0 | 0,000035 | 0,000035 |
| Transferência | 482 kB | 517 kB | 582 kB | 746 kB |

A maior transferência no desktop veio principalmente de duas capas requisitadas antecipadamente pelo navegador. As medianas atingem as metas de desempenho, LCP e CLS.

## 12. Cena ativa

O [ensaio WebGL](webgl-v0.2.json) mediu 60 FPS na capa e nas competências, 59,1 FPS durante as trocas e 30 FPS na janela estreita. A cena usa uma geometria, até uma textura e duas ou oito chamadas de desenho. Não apareceram renderizadores simultâneos nem eventos duplicados de quadro na amostra. No [ensaio estendido](webgl-long-v0.2.json), os contadores de recursos zeraram nas 21 liberações. Nós e ouvintes permaneceram constantes. O heap cresceu de 7,62 para 8,91 MB após coletas forçadas. A causa desse crescimento continua em aberto.

## 13. Problemas corrigidos

A primeira rodada encontrou o brilho do cristal sobre um filtro, interferência do texto na área clicável e dois diálogos no DOM durante uma troca rápida. A segunda revisão confirmou o espaço reservado para o cubo, os filtros com linhas preenchidas, o diálogo em colunas no desktop e a seleção de nomes extensos em 320 px.

## 14. Pendências do proprietário

Faltam o e-mail profissional, o PDF revisado e o domínio. O [guia de conteúdo](CONTENT_GUIDE.md) documenta a ativação. Continuam valendo os perfis de GitHub e LinkedIn. As ilustrações provisórias aprovadas permanecem até a entrega dos desenhos definitivos.

## 15. Limitações reais

O Chrome headless informou Radeon RX 7600. A janela estreita usa a mesma máquina. A visibilidade de aba foi simulada. Não foram medidos INP real, zoom manual, leitores de tela, Safari, Firefox ou aparelhos físicos. A validação do PDF depende do arquivo. Não houve deploy, push, merge ou conexão industrial.

## 16. Executar localmente

Com Node 24 e as dependências instaladas, rode `npm run dev`. Em uma cópia nova, use `npm ci` primeiro. Para validar a saída, execute os comandos abaixo na raiz. Em PowerShell, use `npm.cmd` se necessário.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run captures
npm run build
node scripts/lighthouse.mjs
node scripts/webgl.mjs
node scripts/webgl.mjs --long
npm run preview
```

## 17. Próxima versão

Priorize os contatos profissionais reais, a verificação com leitor de tela e celulares físicos. Meça a antecipação das capas em rede móvel e compare objetos retidos pelo navegador após aquecimento. Quando houver um domínio e autorização para publicar, confira as rotas diretas, o HTTP 404 e as prévias sociais.
