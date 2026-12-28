const email = (import.meta.env.VITE_CONTACT_EMAIL || '').trim()

export const profile = {
  name: 'Gabriel Santoni',
  fullName: 'Gabriel Santoni Espindola',
  github: 'https://github.com/GabbeSant',
  linkedin: 'https://www.linkedin.com/in/gabriel-santoni-espindola/',
  email: /^[^\s@?#&:]+@[^\s@?#&:]+\.[^\s@?#&:]+$/.test(email) ? email : '',
  resume: import.meta.env.HAS_RESUME ? '/curriculo.pdf' : '',
  city: 'São Paulo',
  school: 'Faculdade SENAI Mariano Ferraz',
}

export type Language = 'pt' | 'en'
export function copy(pt: string, en: string) {
  return { pt, en }
}
export type Copy = ReturnType<typeof copy>
