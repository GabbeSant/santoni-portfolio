import type { CSSProperties } from 'react'
import { technologies, type TechnologyId } from '../data/technologies'
import { useLocale } from '../i18n'

export function TechIcon({ id, size = 18 }: { id: TechnologyId; size?: number }) {
  const icon = id === 'native' ? 'react' : id === 'hub' ? 'docker' : id
  return (
    <svg
      className="tech-icon"
      aria-hidden="true"
      width={size}
      height={size}
      style={{ '--pigment': technologies[id].accent } as CSSProperties}
    >
      <use href={'/technology.svg#' + icon} />
    </svg>
  )
}

export function Tech({ stack }: { stack: TechnologyId[] }) {
  const { lang, t } = useLocale()
  return (
    <ul className="tech" aria-label={t('stack')}>
      {stack.map((id) => (
        <li key={id}><TechIcon id={id} />{technologies[id].name[lang]}</li>
      ))}
    </ul>
  )
}
