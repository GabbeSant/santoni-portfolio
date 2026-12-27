# Como atualizar o conteúdo

## Perfil, currículo e disponibilidade

Edite `src/data/profile.ts`. Nome profissional, nome completo, cidade, faculdade e links estão no objeto `profile`. O LinkedIn segue o [perfil público de Gabriel no GitHub](https://github.com/GabbeSant). Os campos `email` e `resume` começam vazios, por isso os respectivos links não aparecem.

Para incluir o currículo, salve o PDF revisado em `public/curriculo.pdf` e preencha `resume` com `'/curriculo.pdf'`. O cabeçalho e a capa passam a oferecer o documento. O GitHub continua no contato. Para incluir e-mail, preencha apenas o endereço em `email`. O componente acrescenta `mailto:`. Revise também a chamada em `Contact.tsx` se o canal preferido mudar.

A disponibilidade profissional fica em `Contact.tsx`. A referência ao último ano em 2027 fica em `About.tsx`. O ano do rodapé é uma marca editorial de 2026. Revise os três ao atualizar o momento profissional.

## Textos em português e inglês

1. Procure rótulos recorrentes em `src/i18n.ts`. Acrescente a mesma chave em `pt` e `en`. O tipo da tabela inglesa acusa chaves faltantes.
2. Dentro de componentes, `say(pt, en)` seleciona o trecho da interface. Nos dados, `copy(pt, en)` cria um par antes de a página saber qual idioma mostrar.
3. Revise textos alternativos, rótulos de botões, legendas, páginas de erro e `src/app/meta.ts`. Títulos próprios e nomes oficiais podem permanecer como no original.
4. Troque o idioma, recarregue a rota e compare a quebra de linha em 320, 390, 768 e 1.366 px. Verifique a leitura dos títulos mais longos.

## Projetos

A ordem em `src/data/projects.ts` controla o encadeamento entre artigos. Os três destaques atuais também ocupam a faixa na capa. Para um novo trabalho, prefira começar pela lista `archive`. Cada tupla contém o nome público, o nome do repositório na conta GabbeSant, o resumo das tecnologias e a descrição bilíngue. Uma string vazia no campo de repositório remove o link. O texto secundário de laboratório é específico do RonaldoV4 e pode ser individualizado ao criar uma nova entrada sem URL.

Para criar outro destaque completo, siga estas etapas.

1. Amplie a união de `slug` em `Project`. Adicione um objeto com os mesmos campos, número editorial, descrição, problema, solução, papel individual, arquitetura, decisão, resultado, aprendizado e stack. Cada afirmação deve ser verificável na documentação ou pelo proprietário.
2. Dê ao novo projeto um tratamento em `ProjectArt` e na folha de estilos. Verifique o recorte da capa e a legenda na página do estudo. Ajuste a seleção de evidências em `Case.tsx` para que a nova rota tenha seu próprio material.
3. Revise a faixa `ProjectStrip` em `Hero.tsx`. Ela foi desenhada para três atalhos. Se houver mais de três destaques, mantenha uma seleção explícita para a capa ou amplie o grid e o mapa das miniaturas.
4. A rota `/projects/slug` e a listagem de URLs do build vêm do array. Atualize os testes e a lista de capturas. Teste a passagem do último estudo para o primeiro.
5. Só habilite `preview` depois de verificar o endereço. Portais que exigem acesso podem ter um link de interface, sem prometer que o sistema inteiro esteja aberto.

## Desenhos, fotos e galeria

`src/data/art.ts` associa as obras aos arquivos de `public/artwork/illustrations`. Atualmente a primeira entrada é o estudo da Nocti, autoral. Os demais trabalhos são apresentados como fan arts. A home mostra as quatro primeiras entradas. Para incluir uma segunda obra original, passe o tipo de cada obra para os dados e altere o filtro em `Gallery.tsx`, que usa o identificador `nocti`.

Para usar a rotina local de reprodução, preserve a ordem dos oito arquivos em `references/illustrations` e a lista correspondente em `scripts/art.mjs`. Acrescente os novos arquivos com nomes estáveis e confira a ordem antes de regenerar. O script atual espera ilustrações WebP. Para trocar uma única arte manualmente, substitua também a miniatura com sufixo `-420.webp` e mantenha a proporção. Atualize a origem do arquivo para que uma próxima execução do script não desfaça a troca.

Não há fotografia de Gabriel no material recebido. O bloco `Story` usa fotos de desenhos. Para incluir uma foto própria, exporte uma versão de cerca de 900 px de largura, retire metadados pessoais e troque o `img` da moldura em `About.tsx`. Atualize dimensões, descrição, legenda e permissões. Para personagem, mascote e café, consulte [o inventário](ASSETS.md).

## Revisão rápida

Rode `npm run lint`, `npm run build` e `npm test`. Atualize as capturas com `npm run captures` e refaça o build se a prévia social mudou. Em `dist` confira os títulos de cada rota e confirme que nenhum contato vazio virou link.
