# Como atualizar o conteúdo

## Perfil, currículo e disponibilidade

Nome profissional, nome completo, cidade, faculdade e links ficam em `src/data/profile.ts`. O LinkedIn segue o [perfil público de Gabriel no GitHub](https://github.com/GabbeSant). Os dois recursos abaixo são independentes.

1. Grave o currículo revisado em `public/curriculo.pdf`. O Vite verifica se o arquivo começa com a assinatura PDF. Revise o conteúdo e abra o documento para conferir a integridade. Com PDF, o cabeçalho e o rodapé ganham o link de currículo e o segundo botão da capa oferece o arquivo. GitHub continua no rodapé. Remova o arquivo para desativar.
2. Crie `.env.local` na raiz ou edite o existente. Escreva `VITE_CONTACT_EMAIL=` e imediatamente após o sinal de igual insira o endereço profissional real, sem o prefixo mailto. É um dado público incluído no HTML e JavaScript. A validação simples verifica o formato. Deixe vazio para desativar. O rodapé passa a oferecer e-mail e cópia. A cópia precisa de HTTPS ou localhost e da permissão do navegador. Se falhar, selecione o texto.
3. Reinicie o servidor de desenvolvimento ou rode `npm run build` e `npm run preview`. Confira em PT e EN a capa, o menu, o rodapé, a abertura do PDF e o aviso de cópia.

A disponibilidade profissional fica em `Hero.tsx` e `Contact.tsx`. A referência ao último ano em 2027 fica em `About.tsx`. O ano do rodapé é uma marca editorial de 2026.

## Textos em português e inglês

1. Procure rótulos recorrentes em `src/i18n.ts`. Acrescente a mesma chave em `pt` e `en`. O tipo da tabela inglesa acusa chaves faltantes.
2. Dentro de componentes, `say(pt, en)` seleciona o trecho da interface. Nos dados, `copy(pt, en)` cria um par antes de a página saber qual idioma mostrar.
3. Revise textos alternativos, rótulos de botões, legendas, páginas de erro e `src/app/meta.ts`. Títulos próprios e nomes oficiais podem permanecer como no original.
4. Troque o idioma, recarregue a rota e compare a quebra de linha em 320, 390, 768 e 1.366 px. Verifique a leitura dos títulos mais longos.

## Tecnologias e filtros

1. Em `src/data/technologies.ts`, inclua em `skills` uma chave estável em letras minúsculas. Siga a chamada de `skill` da entrada React. Informe nome ou par traduzido, categoria, cor de destaque, contexto e uma descrição verificável em dois idiomas. A ordem das propriedades determina a ordem de leitura. Se a ferramenta pertence apenas à equipe, registre-a na parte complementar de `technologies`.
2. Em `public/technology.svg`, adicione ou substitua o `symbol` com o mesmo ID e um `viewBox` válido. Use caminhos vetoriais com `currentColor`, sem scripts ou recursos remotos. Atualize a licença em `public/licenses` e [a origem](ASSETS.md). Para compartilhar um ícone entre ferramentas, confira o mapa em `Tech.tsx`. Confira a face 3D e o fallback.
3. Adicione a chave a `stack` nos projetos correspondentes. Reserve `firstPhase.stack` para uma etapa anterior documentada. O catálogo calcula as opções dessa união. Para evidências complementares, como o próprio portfólio ou a galeria, use `references`. Quando só houver experiência acadêmica confirmada, descreva o contexto e o semestre, como nas fichas de C e PHP.
4. Os filtros de competências vêm de `categories`. Uma nova categoria precisa de paleta em `src/three/scene.ts`, tratamento estático em `crystal.css` e revisão das quebras no celular. As áreas dos projetos ficam em `areas`. Apenas as usadas aparecem. Um trabalho pode ter várias áreas. Confira `/projects?category=backend&tech=java&view=list` e uma pesquisa como `/projects?q=cafeserra`. A busca aceita variação de acentos e caixa.

## Projetos

A ordem em `src/data/projects.ts` controla os artigos e a numeração do arquivo. Para um novo trabalho secundário, acrescente um objeto a `archive` com `kind: 'archive'`, slug único, nome, categoria traduzida, áreas, tecnologias, capa, resumo, detalhe e contribuição. Omita `repo` e `preview` quando indisponíveis. O campo `repo` usa o nome exato na conta de Gabriel. Não atribua a Gabriel toda a stack de um projeto coletivo.

Exporte uma capa 16∶9 para `public/artwork/projects/` com nomes `slug-480.webp` e `slug-960.webp`, dimensões 480 × 270 e 960 × 540. Em `cover.file` use apenas o prefixo, sem largura nem extensão. Traduza `cover.alt` e identifique se é esquema ou captura. O [processo das capas](ARCHIVE_ART.md) mostra como reproduzir os recursos. Confira a ordem e os números nos testes ao mudar o inventário.

Para criar outro destaque completo, siga estas etapas.

1. Amplie a união de `slug` em `Project`. Adicione um objeto com os mesmos campos, número editorial, descrição, problema, solução, papel individual, arquitetura, decisão, resultado, aprendizado e stack. Cada afirmação deve ser verificável na documentação ou pelo proprietário.
2. Dê ao novo projeto um tratamento em `ProjectArt` e na folha de estilos. Verifique o recorte da capa e a legenda na página do estudo. Ajuste a seleção de evidências em `Case.tsx` para que a nova rota tenha seu próprio material.
3. Revise a faixa `ProjectStrip` em `Hero.tsx`. Ela foi desenhada para três atalhos. Se houver mais de três destaques, mantenha uma seleção explícita para a capa ou amplie o grid e o mapa das miniaturas.
4. A rota `/projects/slug` e a listagem de URLs do build vêm do array. Atualize os testes e a lista de capturas. Teste a passagem do último estudo para o primeiro.
5. Só habilite `preview` depois de verificar o endereço. Portais que exigem acesso podem ter um link de interface, sem prometer que o sistema inteiro esteja aberto.

## Desenhos, fotos e galeria

`src/data/art.ts` registra categoria, tipo, dimensões e textos PT/EN. A home mostra as quatro primeiras entradas. A coruja japonesa é a ilustração pedagógica e Nocti é a coruja roxa do AURA. Confira as fontes em [ASSETS](ASSETS.md).

A v0.3.1 tem 9 obras públicas. Para revisar as 14, use `npm run dev` com os dez WebP `10-minutes-*.webp` em `references/novas imagens/`. Reinicie o servidor após repor arquivos. O aviso de autoria em Gallery é bilíngue. O filtro e a referência de Canva usam a mesma condição. Para liberar a coleção no futuro, confirme créditos e permissões, mova apenas derivados autorizados para public, ajuste a condição em vite.config.ts e data/art.ts e atualize os testes das duas galerias.

Para usar a rotina local de reprodução, preserve a ordem dos oito arquivos em `references/illustrations` e a lista correspondente em `scripts/art.mjs`. Acrescente os novos arquivos com nomes estáveis e confira a ordem antes de regenerar. O script atual espera ilustrações WebP. Para trocar uma única arte manualmente, substitua também a miniatura com sufixo `-420.webp` e mantenha a proporção. Atualize a origem do arquivo para que uma próxima execução do script não desfaça a troca.

A foto individual do SESI em Story usa characters/gabriel-sesi-graduation.webp. Preserve o enquadramento, a legenda escolar e a privacidade dos originais.

## Revisão rápida

Rode `npm run lint`, `npm run build` e `npm test`. Atualize as capturas com `npm run captures` e refaça o build se a prévia social mudou. Em `dist` confira os títulos de cada rota e confirme que nenhum contato vazio virou link.
