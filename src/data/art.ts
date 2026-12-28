import { copy as c } from './profile'

const fanArt = [
  [
    'shadows',
    'Hollow Knight',
    c(
      'Estudo em preto e branco com formas em negativo e pequenos pontos de luz.',
      'A black-and-white study of negative space and small highlights.',
    ),
  ],
  [
    'spike',
    'Spike Spiegel',
    c(
      'Retrato de Cowboy Bebop em vermelho, azul e verde escuro.',
      'A Cowboy Bebop portrait in red, blue and deep green.',
    ),
  ],
  [
    'sonic',
    'Sonic',
    c(
      'Estudo de movimento. A silhueta em corrida contra um fundo de traços azuis.',
      'A study of motion. A running silhouette against a background of blue strokes.',
    ),
  ],
  [
    'goku',
    'Dragon Ball',
    c(
      'Dois estudos do Goku com a energia marcada por cores quentes e frias.',
      'Two Goku studies with energy expressed through warm and cool colors.',
    ),
  ],
  [
    'undertale',
    'Undertale',
    c(
      'Estudos de personagens em duas folhas, com contrastes de escala e de cor.',
      'Character studies across two pages, contrasting scale and color.',
    ),
  ],
  [
    'rick',
    'Rick Sanchez',
    c(
      'Retrato de Rick and Morty. Cabelo azul em contraste com o verde do portal.',
      'A Rick and Morty portrait. Blue hair stands out against the green portal.',
    ),
  ],
  [
    'sonic-exe',
    'Sonic.EXE',
    c(
      'Interpretação sombria em grafite e vermelho do personagem criado por fãs.',
      'A dark graphite and red study of the fan-made character.',
    ),
  ],
] as const

export const showStudies = import.meta.env.LOCAL_STUDIES === true

const designs = [
  ['david', 'David', c('Tipografia vertical sobre amarelo e camadas de cor.', 'Vertical type on yellow with overlapping layers of color.')],
  ['eren', 'Eren', c('Retrato em verde sobre uma sequência de quadrinhos em preto e branco.', 'A green portrait over black-and-white manga panels.')],
  ['okarun', 'Okarun', c('Letras em contorno e diagonais vermelhas.', 'Outlined type and red diagonals.')],
  ['draculaura', 'Draculaura', c('Retratos em rosa com letras altas e padronagem xadrez.', 'Pink portraits with tall lettering and a check pattern.')],
  ['gon', 'Gon', c('Recortes sobre fundo vermelho com caracteres japoneses.', 'Cutouts against red with Japanese lettering.')],
] as const

type Artwork = {
  slug: string
  title: ReturnType<typeof c>
  caption: ReturnType<typeof c>
  category: 'traditional' | 'digital' | 'design'
  kind: 'original' | 'fan' | 'design'
  width: number
  height: number
}

export const art: Artwork[] = [
  {
    slug: 'japanese-owl', title: c('Coruja japonesa', 'Japanese owl'), category: 'traditional', kind: 'original', width: 744, height: 992,
    caption: c(
      'Criei esta coruja de faixa japonesa e quimono para minha mãe usar em atividades pedagógicas na educação infantil.',
      'I created this owl in a Japanese headband and kimono for my mother to use in preschool activities.',
    ),
  },
  {
    slug: 'aura-nocti-original', title: c('Nocti', 'Nocti'), category: 'digital', kind: 'original', width: 991, height: 991,
    caption: c(
      'Desenhei a Nocti, coruja roxa de óculos grandes e capa azul, para o AURA. A modelagem 3D teve auxílio de IA.',
      'I designed Nocti, a purple owl with large glasses and a blue cape, for AURA. AI assisted with the 3D modeling.',
    ),
  },
  ...fanArt.map(([slug, title, caption]) => ({
    slug, title: c(title, title), caption, kind: 'fan' as const,
    width: slug === 'shadows' ? 992 : slug === 'sonic-exe' ? 694 : 744, height: 992,
    category: slug === 'shadows' ? 'digital' as const : 'traditional' as const,
  })),
  ...(import.meta.env.LOCAL_STUDIES ? designs.map(([slug, title, detail]) => ({
    slug: '10-minutes-' + slug, title: c(title, title), category: 'design' as const, kind: 'design' as const, width: 1280, height: 720,
    caption: c(
      detail.pt + ' Edição e composição no Canva por Gabriel Santoni com imagens preexistentes.',
      detail.en + ' Edited and composed in Canva by Gabriel Santoni using existing images.',
    ),
  })) : []),
]

export function illustration(slug: string, small = false) {
  const folder = import.meta.env.LOCAL_STUDIES && slug.startsWith('10-minutes-')
    ? '/references/novas%20imagens/'
    : '/artwork/illustrations/'
  return folder + slug + (small ? '-420' : '') + '.webp'
}
export const visual = (name: string) => '/artwork/projects/' + name + '.webp'
