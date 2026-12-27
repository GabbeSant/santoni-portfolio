# Relatório técnico de validação

**Data de referência** 27 de dezembro de 2026. Todas as execuções foram locais. Não houve deploy, commit remoto nem alteração nos repositórios consultados.

## Resultado

| Verificação | Resultado observado |
| --- | --- |
| Dependências e inicialização | npm instalou as dependências e criou o lockfile. Desenvolvimento em 5173 e prévia de produção em 4173 |
| Build, tipagem e lint | `npm run build`, `npm run typecheck` e `npm run lint` concluídos sem erros |
| Pré-renderização | Sete documentos HTML, títulos e descrições próprios, JSON-LD interpretável e imagem social JPEG 1.200 × 630 |
| Playwright | **32 de 32 passaram** na execução final em Chrome, em 31,9 s |
| Varredura de acessibilidade | 14 verificações com axe, nas sete rotas em português escuro e em inglês claro. Nenhuma violação nas regras selecionadas de níveis A e AA |
| Console e rede local | Sem erro inesperado de página ou console nas rotas testadas. Decodificação de todas as imagens verificada |
| Navegação | 29 destinos únicos inventariados. 19 internos conferidos por resposta e presença das âncoras. Dez externos identificados pelas fontes públicas |
| Toque | Edge com viewport de 390 × 844, emulação de toque e escala 2. Passaram o cubo, menu, acesso ao CaféSerra, seleção da produção e recarga em inglês claro |
| Publicação | Vercel configurada, sem publicação. A verificação em domínio real fica pendente |

### Ambientes e cenários

Windows, Node.js 24.22.0, npm 11.19.1, Playwright 1.66.1, Chrome 159.0.8154.113 e Edge 159.0.4402.78. O comando `npm test` usa o Chrome local. A verificação complementar no Edge foi feita fora da suíte.

A capa foi testada em 320 × 568, 360 × 800, 390 × 844, 430 × 932, 768 × 1.024, 1.024 × 768, 1.280 × 720, 1.366 × 768, 1.440 × 900, 1.920 × 1.080 e 2.560 × 1.440. Os testes verificam largura do documento, visibilidade do título e se os botões podem ser alcançados por um toque. As rotas também passaram por verificações de largura em cinco tamanhos depois da troca e recarga de idioma e tema.

O roteiro inclui o primeiro Tab no link de pular conteúdo, ação e foco do menu, links das matérias, navegação circular, abertura de evidências, setas e Escape, restauração do foco no botão, filtros, acordeão, reação do mascote, links de contato e retorno ao topo. O diagrama alterna as branches e as etapas sem disparar ações externas.

O teste 3D usa WebGL 2 com suporte à renderização por software no Chrome headless. Ele ativa a cena via ponteiro, separa as peças, simula perda e restauração por `WEBGL_lose_context`, confirma a troca de seção com apenas um canvas e aciona pausa e retorno. Outro teste impede a criação de WebGL. Um terceiro verifica que a preferência de movimento reduzido dispensa a importação do renderizador. A rolagem com animação ativa também foi verificada até projetos, galeria e contato. Em 1.440 × 900, o destino de projetos começou a 78,94 px do topo, depois do cabeçalho de 78,47 px.

### Lighthouse local

Medianas de três execuções independentes por perfil da página inicial em `http://127.0.0.1:4173/`. Lighthouse 13.9.1, Chrome headless, limites simulados padrão de cada perfil, sem extensão e sem interação inicial. [Valores individuais e horários das medições](lighthouse.json).

| Métrica | Celular emulado | Desktop |
| --- | ---: | ---: |
| Desempenho | **98** | **98** |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| Primeira pintura com conteúdo | 0,76 s | 0,21 s |
| LCP | **2,26 s** | **0,61 s** |
| CLS | 0 | 0,000035 |
| Tempo total de bloqueio | 62,5 ms | 110 ms |
| Índice de velocidade | 2,44 s | 0,79 s |
| Transferência da auditoria | 482.373 bytes | 582.339 bytes |

Desempenho individual de 99, 98 e 98 em celular e 95, 100 e 98 em desktop. A build envia cerca de 116 kB de JavaScript inicial comprimido por gzip. Três medições de carregamento não permitem afirmar a taxa de quadros nem o INP de visitantes reais. Os módulos do renderizador e das animações, aproximadamente 127 e 44 kB gzip respectivamente, são carregados na primeira exploração. O peso da pasta `dist` inteira é cerca de 4,74 MB, incluindo ampliações, todas as variantes de imagens, código e fontes.

Para repetir, inicie `npm run preview` após o build e rode os comandos abaixo em outro terminal. No Windows, se necessário, configure `CHROME_PATH` para o executável local do Chrome.

```sh
npx lighthouse http://127.0.0.1:4173/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless --disable-extensions"
npx lighthouse http://127.0.0.1:4173/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless --disable-extensions"
```

## Refinamento visual

1. A primeira inspeção mostrou contato entre o cabelo e o botão do GitHub no celular, excesso de corte na mão e problemas entre a arte e o título no tablet e em telas grandes. O recorte, a escala da cena, a distância entre linhas e a pintura do cristal foram ajustados. A mão recebeu uma segunda versão ilustrada.
2. Na revisão das páginas completas, foram ajustados a quebra da apresentação, o contraste dos links da capa, a composição da imagem coletiva do AURA e o tratamento das telas estreitas. A otimização que fazia o navegador omitir os visuais abaixo da dobra em capturas completas foi retirada. As capturas foram geradas e inspecionadas novamente.
3. A auditoria identificou botões com nomes acessíveis divergentes e perda de foco ao fechar a galeria. O texto do próprio botão passou a formar o nome, e o diálogo só é desmontado depois de fechar. Os testes de regressão passaram.
4. O primeiro carregamento do WebGL e os efeitos de composição do celular custavam tempo no início. A cena e o GSAP agora aguardam exploração, com SVG funcional no HTML. O celular usa menos camadas e as miniaturas ocultas não precisam ser baixadas. O LCP mediano móvel da rodada anterior era 2,56 s. Com a nova compressão e o carregamento das miniaturas sob demanda, passou a 2,26 s.

[Desktop](screenshots/desktop.jpg) · [Celular](screenshots/mobile.jpg) · [Página inteira](screenshots/home.jpg) · [Tema claro EN](screenshots/light-en.jpg) · [Arquivo](screenshots/projects.jpg) · [AURA](screenshots/aura.jpg) · [HEMEC](screenshots/hemec.jpg) · [CaféSerra](screenshots/cafeserra.jpg) · [Galeria](screenshots/artwork.jpg) · [404](screenshots/404.jpg)

## Verificação das fontes

- O [perfil público de Gabriel](https://github.com/GabbeSant) e os perfis sociais associados confirmaram o endereço do LinkedIn. O destino foi obtido na API pública. Não foi necessário entrar no LinkedIn ou enviar mensagens.
- O [AURA](https://github.com/GabbeSant/aura-project) documenta o nome histórico e o uso de QR Code e RFID. O briefing confirma a autoria do desenho da coruja e o apoio de IA na modelagem. O portfólio não promete sobreposição de objetos na câmera.
- O [HEMEC](https://github.com/GabbeSant/HEMEC) apresenta o cenário atual com Java, React e Docker. A fase anterior com Python foi informada pelo proprietário. O histórico de GabbeSant inclui [fluxos React](https://github.com/GabbeSant/HEMEC/commit/225c4e32790a4855336f588840b4b2868ea5d0ca), [Compose](https://github.com/GabbeSant/HEMEC/commit/5be04f8641cf685743441d13a8cada4d9bab2b1a) e [CI](https://github.com/GabbeSant/HEMEC/commit/a709b2e99f18968563de854e3ddffd81bb64dac0). A [interface pública](https://hemec.vercel.app/) e seu pacote JavaScript responderam HTTP 200. Nenhum login ou fluxo clínico foi executado.
- O [CaféSerra](https://github.com/GabbeSant/cafeserra-devops-g1) foi comparado com seu Dockerfile e workflow. Há registros de [pipeline](https://github.com/GabbeSant/cafeserra-devops-g1/commit/7bd9add3e755401d20934744c4703655118045d6), [ambientes](https://github.com/GabbeSant/cafeserra-devops-g1/commit/89a12f3fbe110a37be1a7c82c4822582d953d7d4) e [testes](https://github.com/GabbeSant/cafeserra-devops-g1/commit/fc19c6d06a507f648858da38ae26a550fd664e71) de GabbeSant. Não foram reproduzidos detalhes internos de conexão. Não houve deploy nem execução do código dos repositórios consultados.
- O arquivo inclui [Web Development Labs](https://github.com/GabbeSant/web-development-labs-DevWeb), [Python](https://github.com/GabbeSant/Lista-de-Exercicios-python), [ETEGAMES](https://github.com/GabbeSant/ETEGAMES-PROJETO-Backend) e [SMART 4.0](https://github.com/GabbeSant/smart40-expedicao-oee). RonaldoV4 usa somente a descrição fornecida, pois não foi localizado repositório público correspondente.

## Limites e próximas verificações

- O site foi testado em navegadores Chromium locais. Ainda convém verificar em Safari, Firefox, iPhone e Android físicos, com teclado ampliado, leitor de tela e GPU móvel. As varreduras automáticas não certificam WCAG 2.2 AA.
- A primeira visita é em português e os documentos estáticos são PT-BR. O inglês é uma preferência local. Caso a indexação independente em inglês passe a ser prioridade, a próxima evolução é gerar caminhos específicos com `hreflang`.
- Sem domínio, não se gravou URL canônica fictícia. Em build isolada com a própria origem de loopback, foram conferidos os seis endereços indexáveis, `robots.txt` e a canônica do CaféSerra. O diretório final não contém essa origem de teste.
- O fallback da prévia do Vite mostra a tela 404 via React e pode responder HTTP 200 para caminhos desconhecidos. O build inclui `404.html`. Após uma publicação autorizada, confira o código HTTP, as rotas limpas e a imagem social no domínio final.
- Permanecem pendentes e-mail, currículo, domínio e as artes definitivas. É recomendável que Gabriel revise os relatos em primeira pessoa e os títulos descritivos dos desenhos antes de divulgar. Nenhuma fotografia pessoal foi simulada.
