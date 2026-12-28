import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { profile } from '../data/profile'
import { useLocale } from '../i18n'
import { Brand, External, Icon } from './Graphics'

const items = ['home', 'projects', 'skills', 'about', 'artwork', 'contact'] as const
type Section = (typeof items)[number]

function useSection() {
  const { pathname } = useLocation()
  const [section, setSection] = useState<Section>('home')
  useEffect(() => {
    const nodes = items.map((id) => document.getElementById(id))
    function update() {
      let current: Section = pathname.startsWith('/projects')
        ? 'projects'
        : pathname === '/artwork'
          ? 'artwork'
          : 'home'
      for (const [i, node] of nodes.entries()) {
        if (node && node.getBoundingClientRect().top <= window.innerHeight * 0.37) current = items[i]
      }
      if (
        nodes.at(-1) &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      )
        current = 'contact'
      setSection(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])
  return section
}

type Controls = {
  light: boolean
  onTheme: () => void
  reduced: boolean
  paused: boolean
  onPause: () => void
}
export function Header({ light, onTheme, reduced, paused, onPause }: Controls) {
  const { lang, t, toggleLanguage } = useLocale()
  const menu = useRef<HTMLDialogElement>(null)
  const active = useSection()
  const close = () => menu.current?.close()
  const nav = (
    <nav aria-label={t('nav')}>
      {items.map((item) => (
        <Link
          key={item}
          to={item === 'home' ? '/' : '/#' + item}
          aria-current={active === item ? 'location' : undefined}
          onClick={close}
        >
          {t(item)}
        </Link>
      ))}
      {profile.resume && (
        <External href={profile.resume}>
          {t('resume')} <Icon name="diagonal" size={15} />
        </External>
      )}
    </nav>
  )
  return (
    <>
      <a className="skip-link" href="#content">
        {t('skip')}
      </a>
      <header className="site-header">
        <div className="wrapper header-row">
          <Brand />
          {nav}
          <div className="settings">
            <button type="button" className="language" onClick={toggleLanguage} title={t('lang')}>
              <Icon name="globe" size={17} />
              <b className={lang === 'pt' ? 'current' : ''}>PT</b>
              <span>/</span>
              <b className={lang === 'en' ? 'current' : ''}>EN</b>
              <span className="sr-only"> {t('lang')}</span>
            </button>
            <button
              className="icon-btn theme-button"
              onClick={onTheme}
              aria-label={t(light ? 'dark' : 'light')}
              title={t(light ? 'dark' : 'light')}
            >
              <Icon name={light ? 'moon' : 'sun'} size={23} />
            </button>
            <button
              className="icon-btn open-menu"
              aria-haspopup="dialog"
              aria-label={t('menu')}
              onClick={() => menu.current?.showModal()}
            >
              <Icon name="menu" size={26} />
            </button>
          </div>
        </div>
      </header>
      <dialog
        className="menu"
        ref={menu}
        aria-label={t('nav')}
        onClick={(e) => {
          if (e.target === menu.current) close()
        }}
      >
        <div className="wrapper">
          <div className="menu-head">
            <span onClick={close}>
              <Brand />
            </span>
            <button className="icon-btn" aria-label={t('close')} onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          {nav}
        </div>
      </dialog>
      {!reduced && (
        <button
          type="button"
          className="playback"
          onClick={onPause}
          aria-label={t(paused ? 'play' : 'pause')}
          title={t(paused ? 'play' : 'pause')}
        >
          <Icon name={paused ? 'play' : 'pause'} size={16} />
        </button>
      )}
    </>
  )
}
