import { Link } from 'react-router'
import type { ReactNode } from 'react'
import { useLocale } from '../i18n'

const paths = {
  search: 'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0ZM15 15l6 6',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  copy: 'M8 8h13v13H8zM16 4V3H3v13h1',
  diagonal: 'M5 19 19 5M5 5h14v14',
  downRight: 'M5 5l14 14M5 19h14V5',
  down: 'M12 2v19M4 13l8 8 8-8',
  up: 'M12 22V3m-8 8 8-8 8 8',
  right: 'M2 12h20m-8-8 8 8-8 8',
  left: 'M22 12H2m8-8-8 8 8 8',
  sun: 'M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6M18.4 18.4 20 20M4 20l1.6-1.6M18.4 5.6 20 4M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0',
  moon: 'M20.9 14.2A9.2 9.2 0 0 1 9.8 3.1 9.2 9.2 0 1 0 20.9 14.2Z',
  plus: 'M12 4v16M4 12h16',
  close: 'M4 4l16 16M4 20 20 4',
  menu: 'M2 6h20M6 12h16M2 18h20',
  pin: 'M20 9.7C20 15.1 12 22 12 22S4 15.1 4 9.7a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  globe:
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5.3 5.5 5.3 14.5 0 20C6.7 16.5 6.7 7.5 12 2Z',
  pause: 'M8.5 5v14m7-14v14',
  play: 'M6 3v18l14-9z',
  expand: 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
  linkedin: 'M3 3h18v18H3zM7.5 10.5V17m0-10v.1M11.5 17v-6.5m0 3a2.75 2.75 0 1 1 5.5 0V17',
}
type IconName = keyof typeof paths | 'github'
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'pause' ? 3.5 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'github' ? (
        <path
          stroke="none"
          fill="currentColor"
          d="M12 .5a11.8 11.8 0 0 0-3.7 23c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.7.3 2.9.2 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.8 11.8 0 0 0 12 .5Z"
        />
      ) : (
        <path d={paths[name]} />
      )}
    </svg>
  )
}

export function Mark() {
  return (
    <svg aria-hidden="true" className="mark" fill="currentColor" viewBox="0 0 52 60">
      <path d="M26 1 51 15 40 21 26 13 13 20 51 41v4L26 59 1 45l11-6 14 8 13-7L1 19v-4z" />
      <path fill="var(--mark-face, #fff200)" d="m1 24 14 8-14 8zm50 12-14-8 14-8z" />
    </svg>
  )
}

export function Brand() {
  const { t } = useLocale()
  return (
    <Link className="brand" to="/" aria-label={`Santoni · ${t('home')}`}>
      <Mark />
      <span>Santoni</span>
    </Link>
  )
}

export function External({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  const { t } = useLocale()
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> ({t('newTab')})</span>
    </a>
  )
}

export function SectionTag({ no, children }: { no: string; children: ReactNode }) {
  return (
    <div className="section-tag micro">
      <span>{no}</span>
      <i aria-hidden="true" />
      {children}
    </div>
  )
}

export function Spark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={'spark ' + className} viewBox="0 0 40 48" fill="currentColor">
      <path d="M20 0C22 19 23 21 40 24 23 26 22 30 20 48 18 30 17 26 0 24 17 21 18 19 20 0Z" />
    </svg>
  )
}
