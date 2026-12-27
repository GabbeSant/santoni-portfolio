export const profile = {
  name: 'Gabriel Santoni',
  fullName: 'Gabriel Santoni Espindola',
  github: 'https://github.com/GabbeSant',
  linkedin: 'https://www.linkedin.com/in/gabriel-santoni-espindola/',
  email: '',
  resume: '',
  city: 'São Paulo',
  school: 'Faculdade SENAI Mariano Ferraz',
}

export type Language = 'pt' | 'en'
export function copy(pt: string, en: string) {
  return { pt, en }
}
export type Copy = ReturnType<typeof copy>
