import { copy as c } from './profile'

export const art = [
  [
    'nocti',
    'Nocti',
    c(
      'Estudo de personagem para o AURA. A coruja de asas abertas ainda no papel.',
      'A character study for AURA. Nocti with wings spread, still on paper.',
    ),
  ],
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

export const illustration = (slug: string, small = false) =>
  '/artwork/illustrations/' + slug + (small ? '-420' : '') + '.webp'
export const visual = (name: string) => '/artwork/projects/' + name + '.webp'
