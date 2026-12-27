# Sistema visual

## A assinatura

O símbolo é um S de fita dobrada dentro de um contorno hexagonal implícito. Os dois triângulos amarelos fazem a leitura de faces em perspectiva. A palavra Santoni recebe inclinação, peso e espaçamento próprios em `.brand`. O símbolo está no componente `Mark` e no favicon `public/santoni.svg`. Preserve a relação entre os dois se alterar o desenho.

A capa combina a silhueta e o ângulo de câmera dos pôsteres de jogos dos anos 2000 com títulos de revista. O personagem e a composição inspiram-se nas referências fornecidas. O cabeçalho, o nome, os links, os prismas, as linhas de velocidade e o fundo são elementos independentes. O protótipo original permanece na pasta de referências.

## Tokens de cor

Os valores estão em `src/styles/base.css`. Prefira uma função semântica ao definir a cor de um novo componente.

| Uso | Token | Escuro | Claro |
| --- | --- | --- | --- |
| Fundo | `--bg` | `#080811` | `#F6F7FF` |
| Seções alternadas | `--panel` | `#10101E` | `#E6E8FC` |
| Títulos | `--fg` | `#FAFAFF` | `#11112B` |
| Leitura | `--body` | `#C6C6D7` | `#34344D` |
| Legendas | `--muted` | `#AAAAC2` | `#565671` |
| Divisórias | `--line` | `#343344` | `#C6C7DE` |
| Ênfase | `--accent` | `#B299FF` | `#5000D1` |
| Foco e número | `--signal` | `#FFF200` | `#5300EC` |

O violeta intenso ocupa o cabeçalho. O amarelo identifica o próximo passo no escuro. No claro, o botão principal usa violeta com texto branco. Cada matéria herda um tom de projeto em `--tone`. No AURA, violeta e amarelo lembram o céu da Nocti. O HEMEC usa azul e grade cartesiana. O CaféSerra traz creme, café e laranja.

## Tipo e legibilidade

- Anton em caixa-alta compõe a capa e os títulos `.display`. A inclinação usa `skew` no elemento que contém o texto. Deixe margem lateral para a projeção das letras.
- Manrope variável cobre textos, navegação e controles. A entrelinha dos parágrafos é de 1,75.
- Barlow Condensed ExtraBold Italic dá ritmo aos atalhos, números e títulos menores.
- O uso da fonte monoespaçada do sistema fica restrito a etiquetas e tecnologias.

## Grid e escala

`.wrapper` centraliza até 1.600 px. Em telas grandes a margem padrão é 6,1 vw dentro dos limites definidos por `--gutter`. O espaçamento vertical usa `--section` de 76 a 142 px e passa a 64 px no celular. `--gap` separa colunas. A capa alterna a sobreposição horizontal e o empilhamento vertical. As matérias alternam os lados da imagem.

| Faixa de largura | Mudança principal |
| --- | --- |
| 320 a 370 px | Logotipo, espaçamento e botões compactos |
| Até 700 px | Nome, ações e arte em sequência. Faixa de projetos com links de texto |
| Até 760 px | Projetos, competências, trajetória e rodapé em uma coluna |
| Até 850 px | Menu em diálogo, galeria em duas colunas e abertura do estudo empilhada |
| 701 a 1.100 px | Recorte intermediário do personagem e ações compactas |
| A partir de 1.830 px | Compensação da largura máxima da coluna e tratamento para monitores muito largos |

Os pontos de quebra ficam nos arquivos de cada componente. Esta tabela registra seus papéis. Ao mudar um valor, teste também um pixel abaixo e acima. Os títulos usam `clamp` e os botões aceitam quebra de linha no grupo `.actions`.

## Componentes e estados

- `.btn.primary` conduz ao trabalho e ao contato. `.btn.solid` abre as matérias. `.text-link` cobre ações secundárias e links externos.
- `.section-tag` identifica a seção com número, três cortes diagonais e um título curto. Não substitui um heading.
- `.project-art` recorta a composição de capa. A galeria e o diálogo preservam a proporção dos desenhos. Use a elevação `--shadow` em fotografias e recortes.
- `--rule` é a borda de separação. A pausa fica na camada 9, o cabeçalho na 10 e o atalho de teclado na 12. O diálogo nativo ocupa a camada superior do navegador.
- Mantenha indicação por texto e foco em todos os controles. A animação responde a `--fast`, `--slow` e `--ease`. Consulte [Animações](ANIMATIONS.md) antes de introduzir movimento contínuo.
