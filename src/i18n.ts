import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import type { Language } from './data/profile'

const pt = {
  home: 'Início',
  projects: 'Projetos',
  about: 'Sobre',
  artwork: 'Arte',
  contact: 'Contato',
  menu: 'Abrir menu',
  close: 'Fechar',
  nav: 'Navegação principal',
  lang: 'Mudar para inglês',
  dark: 'Ativar tema escuro',
  light: 'Ativar tema claro',
  skip: 'Pular para o conteúdo',
  pause: 'Pausar animações',
  play: 'Retomar animações',
  resume: 'Currículo',
  role: 'Desenvolvedor de Software',
  country: 'Brasil',
  view: 'Ver projetos',
  case: 'Ver projeto',
  next: 'Próximo projeto',
  archive: 'Arquivo de projetos',
  more: 'Outros projetos',
  selected: 'Em destaque',
  myRole: 'Minha participação',
  stack: 'Tecnologias',
  back: 'Voltar ao início',
  top: 'Voltar ao topo',
  previous: 'Imagem anterior',
  forward: 'Próxima imagem',
  enlarge: 'Ampliar',
  gallery: 'Ver galeria',
  preview: 'Ver interface',
  contactTitle: 'Vamos conversar?',
  galleryTitle: 'Estúdio de arte',
  archiveLink: 'Todos os projetos',
  skills: 'Competências',
  story: 'Minha história',
  error: 'Página não encontrada',
  artNote: 'Arte provisória gerada por IA',
  breakCube: 'Separar o cubo em oito peças',
  joinCube: 'Reunir as peças do cubo',
  crystal: 'Cubo de cristal',
  newTab: 'abre em outra aba',
  profile: 'Perfil',
}
const en: Record<keyof typeof pt, string> = {
  home: 'Home',
  projects: 'Projects',
  about: 'About',
  artwork: 'Art',
  contact: 'Contact',
  menu: 'Open menu',
  close: 'Close',
  nav: 'Main navigation',
  lang: 'Switch to Portuguese',
  dark: 'Use dark theme',
  light: 'Use light theme',
  skip: 'Skip to content',
  pause: 'Pause animations',
  play: 'Resume animations',
  resume: 'Résumé',
  role: 'Software Developer',
  country: 'Brazil',
  view: 'View projects',
  case: 'View project',
  next: 'Next project',
  archive: 'Project archive',
  more: 'Other projects',
  selected: 'Featured',
  myRole: 'My role',
  stack: 'Technologies',
  back: 'Back to home',
  top: 'Back to top',
  previous: 'Previous image',
  forward: 'Next image',
  enlarge: 'Enlarge',
  gallery: 'View gallery',
  preview: 'View interface',
  contactTitle: 'Let’s talk',
  galleryTitle: 'Art studio',
  archiveLink: 'All projects',
  skills: 'Skills',
  story: 'My story',
  error: 'Page not found',
  artNote: 'Temporary AI-generated artwork',
  breakCube: 'Split the cube into eight pieces',
  joinCube: 'Reassemble the cube',
  crystal: 'Crystal cube',
  newTab: 'opens a new tab',
  profile: 'Profile',
}

void i18n.use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en } },
  lng: typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'pt',
  fallbackLng: 'pt',
  initAsync: false,
  showSupportNotice: false,
  interpolation: { escapeValue: false },
})

export function useLocale() {
  const { t, i18n } = useTranslation()
  const lang: Language = i18n.language === 'en' ? 'en' : 'pt'
  function toggleLanguage() {
    const next = lang === 'en' ? 'pt' : 'en'
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en'
    remember('language', next)
    void i18n.changeLanguage(next)
  }
  return { lang, t, toggleLanguage, say: (pt: string, en: string) => (lang === 'pt' ? pt : en) }
}

export function remember(key: string, value: string) {
  try {
    localStorage.setItem('santoni.' + key, value)
  } catch {
    /* Navegação privada */
  }
}
