import { profile, type Language } from '../data/profile'
import { projects } from '../data/projects'

export const paths = [
  '/',
  '/projects',
  ...projects.map((p) => '/projects/' + p.slug),
  '/artwork',
  '/404',
]
export function metadata(path: string, lang: Language) {
  const en = lang === 'en'
  const project = projects.find((p) => path === '/projects/' + p.slug)
  const role = en ? 'Software Developer' : 'Desenvolvedor de Software'
  const is404 = !paths.includes(path) || path === '/404'
  const page =
    project?.name ||
    (is404
      ? '404'
      : path === '/artwork'
        ? en
          ? 'Art studio'
          : 'Estúdio de arte'
        : en
          ? 'Projects'
          : 'Projetos')
  const title = path === '/' ? profile.name + ' — ' + role : page + ' — ' + profile.name
  const description =
    project?.description[lang] ??
    (path === '/artwork'
      ? en
        ? 'Original characters, traditional drawings and digital fan art by Gabriel Santoni.'
        : 'Personagens autorais, desenhos tradicionais e fan arts digitais de Gabriel Santoni.'
      : path === '/projects'
        ? en
          ? 'Explore Gabriel Santoni’s projects by technology, from React and Java to industrial automation. Read the AURA, HEMEC and CaféSerra case studies.'
          : 'Explore os projetos de Gabriel Santoni por tecnologia, de React e Java à automação industrial. Leia os estudos de AURA, HEMEC e CaféSerra.'
        : is404
          ? en
            ? 'Page not found.'
            : 'Página não encontrada.'
          : en
            ? 'Gabriel Santoni, software developer in São Paulo, Brazil. Explore software, automation and illustration projects.'
            : 'Gabriel Santoni, desenvolvedor de software em São Paulo, Brasil. Conheça meus projetos de software, automação e ilustração.')
  const origin = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || ''
  const url = origin && !is404 ? origin + path : ''
  const person = {
    '@type': 'Person',
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: role,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    ...(origin && { url: origin + '/' }),
  }
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    ...(project
      ? {
          '@type': 'CreativeWork',
          name: project.name,
          description,
          creator: person,
          ...(url && { url }),
          sameAs: profile.github + '/' + project.repo,
        }
      : person),
  })
  return {
    title,
    description,
    url,
    image: origin + '/social.jpg',
    ld,
    is404,
    locale: en ? 'en_US' : 'pt_BR',
  }
}

export function updateMetadata(path: string, lang: Language) {
  const info = metadata(path, lang)
  document.title = info.title
  const fields = {
    description: info.description,
    'og:title': info.title,
    'og:description': info.description,
    'og:locale': info.locale,
    'og:url': info.url,
    'og:image': info.image,
    'twitter:title': info.title,
    'twitter:description': info.description,
    'twitter:image': info.image,
    robots: info.is404 ? 'noindex' : 'index,follow',
  }
  for (const [key, content] of Object.entries(fields)) {
    const attr = key.startsWith('og:') ? 'property' : 'name'
    const node = document.querySelector(`meta[${attr}="${key}"]`) || document.createElement('meta')
    if (!content) node.remove()
    else {
      node.setAttribute(attr, key)
      node.setAttribute('content', content)
      if (!node.isConnected) document.head.append(node)
    }
  }
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical && info.url) canonical.href = info.url
  else if (!info.url) canonical?.remove()
  else
    document.head.append(
      Object.assign(document.createElement('link'), { rel: 'canonical', href: info.url }),
    )
  const ld =
    document.querySelector('#schema') ||
    Object.assign(document.createElement('script'), { id: 'schema', type: 'application/ld+json' })
  ld.textContent = info.ld
  if (!ld.isConnected) document.head.append(ld)
}
