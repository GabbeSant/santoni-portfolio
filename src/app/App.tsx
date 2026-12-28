import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Header } from '../components/Header'
import { Contact, Mascot } from '../components/Contact'
import { Icon } from '../components/Graphics'
import { Hero } from '../components/Hero'
import { Skills } from '../components/Skills'
import { Catalog } from '../pages/Catalog'
import { Intro, Story } from '../components/About'
import { Projects } from '../components/Projects'
import { Gallery } from '../components/Gallery'
import { Case } from '../pages/Case'
import { projects } from '../data/projects'
import { remember, useLocale } from '../i18n'
import { updateMetadata } from './meta'
import { useMotion } from './useMotion'

function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Projects />
      <Skills />
      <Story />
      <Gallery />
    </>
  )
}
function Missing() {
  const { t, say } = useLocale()
  return (
    <section className="missing wrapper">
      <div>
        <h1 className="display">
          404<em>.</em>
        </h1>
        <h2>{t('error')}</h2>
        <p>
          {say(
            'Até o ouriço perdeu a pista dessa página.',
            'Even the hedgehog lost track of this page.',
          )}
        </p>
        <Link className="btn solid" to="/">
          <Icon name="left" />
          {t('back')}
        </Link>
      </div>
      <Mascot />
    </section>
  )
}
export function App() {
  const { lang } = useLocale()
  const location = useLocation()
  const action = useNavigationType()
  const path = location.pathname.replace(/\/$/, '') || '/'
  const [light, setLight] = useState(false)
  const motion = useMotion(path)
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), [])
  function onTheme() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    remember('theme', theme)
    setLight(!light)
  }
  useEffect(() => {
    updateMetadata(path, lang)
  }, [path, lang])
  const previous = useRef(location)
  useLayoutEffect(() => {
    const from = previous.current
    previous.current = location
    // Filtrar na mesma página não deve deslocar a tela nem tirar o foco da busca.
    if ((path === '/projects' || path === '/artwork') && from.pathname === location.pathname &&
        from.search !== location.search && !location.hash) return
    const target = document.getElementById(location.hash.slice(1)) ?? document.getElementById('content')
    if (!target || (action === 'POP' && !location.hash)) return
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    const smooth =
      location.hash &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      document.documentElement.dataset.paused !== 'true'
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
  }, [location, action, path])

  return (
    <>
      <Header light={light} onTheme={onTheme} {...motion} />
      <main id="content" tabIndex={-1}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Catalog />} />
          {projects.map((project) => (
            <Route
              key={project.slug}
              path={'/projects/' + project.slug}
              element={<Case key={project.slug} project={project} />}
            />
          ))}
          <Route path="/artwork" element={<Gallery standalone />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Contact />
    </>
  )
}
