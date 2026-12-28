# Inventário visual e procedência

## Novidades da v0.2.0

O [inventário das cinco capas](ARCHIVE_ART.md) documenta as capturas dos repositórios, diagramas, matrizes e reprodução local. As imagens dos projetos usam dois tamanhos WebP. O diálogo solicita a maior variante quando necessário.

`public/technology.svg` é um sprite servido pela mesma origem. O catálogo, as competências e o cristal usam os mesmos símbolos. O atributo `viewBox` preserva a escala original. A cor segue `currentColor`.

- Os vetores de Java e Playwright vieram de [Devicon 2.17.0](https://github.com/devicons/devicon/tree/v2.17.0), variantes plain, com [licença MIT](../public/licenses/Devicon.txt).
- Os outros 25 símbolos de marcas vieram de [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0), com [CC0](../public/licenses/SimpleIcons.txt). Os pacotes foram lidos sem executar seus scripts. A licença da coleção não transfere direitos de marca. Os símbolos identificam ferramentas, sem indicação de patrocínio.
- SQL, H2, JPA, CLP, lógica de contatos, integração industrial, desenho, arte digital, personagem, identidade, RFID e Texto Estruturado usam pictogramas próprios desta edição. React Native e Docker Hub compartilham os símbolos de suas famílias.

O roteiro `npm run captures` registra capa, ficha, filtro, arquivo, diálogo, grade, lista e rotas. A imagem social é derivada da capa da build local. Refaça o build depois das capturas.

## Ilustrações provisórias

Os três recursos abaixo foram gerados com ImageGen integrado para este projeto. São independentes das interfaces e ficam fora da galeria de desenhos de Gabriel. Consulte os [prompts registrados](IMAGE_PROMPTS.md).

| Recurso | Matriz local | Variantes em `public/artwork` | Formato recomendado para a troca |
| --- | --- | --- | --- |
| Alter ego | `art-sources/gabriel.png` | `characters/gabriel-{540,690,860,1254}.webp` | PNG transparente, quadrado, pelo menos 1.254 × 1.254 |
| Mascote | `art-sources/pet.png` | `characters/ourico-{400,860}.webp` | PNG transparente, quadrado, 1.254 × 1.254 ou maior |
| CaféSerra | `art-sources/coffee.png` | `projects/coffee-{240,720,1440}.webp` | Ilustração horizontal, 3:2, pelo menos 1.440 × 960 |

A primeira tentativa de personagem, `art-sources/hero.png`, é a referência da edição que corrigiu a mão. Apenas `gabriel.png` gera as versões servidas. No quadrado de Gabriel mantenha o rosto à direita, a palma aberta no lado esquerdo e a área superior esquerda transparente. O cubo é renderizado separadamente. O café é uma interpretação gráfica do tema da cooperativa fictícia.

Ao receber os originais definitivos, substitua as matrizes correspondentes, rode `node scripts/art.mjs` e verifique o encontro da palma com `.hero-art .crystal` em `src/styles/cover.css`. Ajuste legendas de IA somente nos recursos que efetivamente foram substituídos. Confira `Hero.tsx`, `Contact.tsx`, `Projects.tsx`, `Gallery.tsx` e `Case.tsx`. Gere novas capturas e um novo build.

## Acervo do proprietário

As imagens em `references/illustrations` foram fornecidas junto com o briefing. As cópias para ampliação preservam o arquivo WebP recebido. As versões menores têm largura de 420 px. Todos os destinos da tabela ficam em `public/artwork/illustrations`.

| Final do nome original | Destino | Conteúdo apresentado | Dimensões |
| --- | --- | --- | --- |
| `17_00_22` | `shadows.webp` | Estudo em preto e branco associado a Hollow Knight | 992 × 992 |
| `17_00_26` | `japanese-owl.webp` | Coruja de quimono para atividades de educação infantil | 744 × 992 |
| `17_00_29` | `sonic.webp` | Estudo de movimento de Sonic | 744 × 992 |
| `17_00_31` | `goku.webp` | Dois estudos de Dragon Ball | 744 × 992 |
| `17_00_33` | `sonic-exe.webp` | Interpretação de Sonic.EXE | 694 × 992 |
| `17_00_36` | `undertale.webp` | Estudos de Undertale | 744 × 992 |
| `17_00_38` | `spike.webp` | Retrato associado a Cowboy Bebop | 744 × 992 |
| `17_00_46` | `rick.webp` | Retrato de Rick and Morty | 744 × 992 |

Os nomes descritivos dos estudos resultam da inspeção visual e podem ser corrigidos em `src/data/art.ts`. Gabriel confirmou que a coruja japonesa é uma criação para sua mãe. Os direitos dos personagens de terceiros continuam com os respectivos titulares. Não há licença aberta presumida para os desenhos.

## Arquivos públicos dos projetos

Materiais do [AURA](https://github.com/GabbeSant/aura-project/tree/e67a52d57fd5b33fc40415216435fbe8ab754687) e do [HEMEC](https://github.com/GabbeSant/HEMEC/tree/a65e1f7dca681f3d38b4171a29aef50144abc9d3) foram consultados em 27 de dezembro de 2026 e copiados localmente para este portfólio, conforme autorização do proprietário. As capturas pertencem aos respectivos projetos de equipe. Os arquivos finais são WebP em `public/artwork/projects`. O script de artes pessoais não os sobrescreve.

| Projeto e origem no repositório | Destino e largura |
| --- | --- |
| AURA · `website/public/images/nocti.webp` | `nocti` em 170 e 620 px |
| AURA · `website/public/images/aura-friends.webp` | `friends` em 940 px |
| AURA · `hardware/aura-prototype-active-leds.jpeg` | `aura-physical-aura-physical-prototype-1100.webp.webp` |
| AURA · `docs/screenshots/nocti-profile.png` | `profile` em 1.366 px |
| AURA · `docs/screenshots/website-home-desktop.png` | `aura-site` em 1.366 px |
| HEMEC · `docs/telas/dashboard.png` | `dashboard` em 280, 780 e 1.366 px |
| HEMEC · `docs/telas/inventario.png` | `inventory` em 1.366 px |
| HEMEC · `docs/telas/ordem-servico.png` | `order` em 1.366 px |

A coruja foi concebida e desenhada por Gabriel. A conversão para modelo tridimensional teve auxílio de IA. Os demais personagens aparecem como parte do trabalho coletivo. A apresentação do HEMEC usa capturas da base de demonstração. Para substituí-las, mantenha uma área aproximada de 1.366 × 850 e use dados de teste. O [workflow real do CaféSerra](https://github.com/GabbeSant/cafeserra-devops-g1/blob/ff234421496341812ca7de68a77d880f13cfd8a8/.github/workflows/ci-cd.yml) fundamenta o diagrama em HTML. Não há captura simulada do serviço.

## Identidade, fontes e reprodução

O favicon, a marca, o cristal de fallback, as faixas, os padrões e a textura de grão foram criados para este site. `public/grain.png` é uma textura procedural de 150 × 150. O ícone de GitHub serve para identificar o serviço de destino. O nome Santoni, o símbolo e a ilustração de Gabriel formam a identidade do portfólio.

As fontes locais Anton, Manrope e Barlow Condensed vêm dos pacotes Fontsource, com SIL Open Font License 1.1. Os avisos estão em `public/licenses`. Os demais pacotes mantêm as próprias licenças. Este inventário não transfere nem amplia direitos de uso.

As três referências de marca, os dois conceitos, as sete inspirações e `references/prototype/Santoni.html` foram inspecionados para definir a direção. Nenhum conceito ou página inteira virou fundo da interface. `public/social.jpg` é uma captura real da capa em 1.200 × 630, gerada por `scripts/captures.mjs` para os metadados. As capturas de QA ficam em `docs/screenshots`.

## Behind the Cube · 0.3.0

Fontes privadas em `references/novas imagens`. Derivados em `public/artwork`, recortados ou redimensionados com Sharp, WebP sem EXIF. As obras em illustrations têm miniaturas de 420 px. Os pictogramas de Excel e Canva foram desenhados no sprite local.

| Fonte | Uso e decisão |
| --- | --- |
| 11200424form_sesi… | characters/gabriel-sesi-graduation.webp, 960 × 1200. Retrato individual, recorte sem retoque facial. A foto de grupo 11185150 ficou de fora. |
| IMG-20251024-WA0000 | illustrations/aura-nocti-original.webp, original do AURA. O desenho antes identificado com esse nome passou a japanese-owl. |
| David, Eren, Okarun, DRACULAURA, Gon | Estudos locais de composição gráfica. Os cinco PNGs, os WebP de 1280 × 720 e as miniaturas de 420 px ficam em `references/novas imagens/`. |
| 26-EXT-ADS1-BANNER.pdf | Banner e slides (`Libras-na-Pratica.pdf`) somente na pasta privada. Exclusão por decisão editorial do proprietário na v0.3.1. Créditos do projeto coletivo, conforme o banner — Arthur Reis, Beatriz Alburqueque, Bruno Gomes, Felipe Saadi, Gabriel Santoni, Guilherme Rodrigues, Gustavo Maschette e Jefferson José. Orientação de Caio Vinicius. |
| PNGs 13_42_29 e 13_42_24 | projects/aura-wooden-prototype.webp usa a montagem sem pessoas do primeiro registro. O segundo ficou de fora. A foto com LEDs já existia em aura-physical-prototype-1100.webp. |
| PNGs 13_42_37 e 13_42_47 | projects/smart40-production-line.webp e projects/industrial-automation-station.webp. Enquadramento da planta sem rosto de terceiros e detalhe da estação. Registros de laboratório, sem atribuição de código. |
| PNGs 13_42_41, 44 e 50 | Detalhes redundantes, baixa resolução ou quadro de aula. Sem uso público. |

Gabriel selecionou e forneceu as fotografias industriais, os registros do AURA e as demais fotos desta pasta. Os arquivos chamados “Imagem do ChatGPT” são fotografias que ele já havia anexado à conversa e baixou novamente. O nome vem desse download. O fornecimento registra a origem dos arquivos recebidos. A autoria, os créditos de terceiros e a autorização para publicar cada imagem são informações distintas.

## 0.3.1 · Final Touches

Gabriel Santoni encontrou na internet as referências de David, Eren, Okarun, Draculaura e Gon quando produziu 10 MINUTES. Ele tentou reencontrá-las e não conseguiu recuperar os endereços originais, todos os nomes dos artistas ou as licenças. Gabriel realizou a edição, a disposição dos elementos, a tipografia, o tratamento visual e a composição no Canva. As imagens e os personagens pertencem aos respectivos autores e titulares. O aviso bilíngue registra os créditos conhecidos. A publicação depende de permissões ainda desconhecidas.

Os dez WebP de 10 MINUTES. constam no histórico em `b0c556b`. A versão 0.3.1 os retira da árvore pública e usa cópias locais privadas. A distribuição tem 9 obras. A revisão local com os recursos completos tem 14.

Os pictogramas de C e PHP são desenhos vetoriais locais no sprite. Structured Text reutiliza o símbolo `st`. A grade, o cristal e o fallback usam os mesmos identificadores.
