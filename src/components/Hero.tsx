import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { visual } from '../data/art'
import { useLocale } from '../i18n'
import { Crystal } from '../three/Crystal'
import { External, Icon, Spark } from './Graphics'

function CoverPrint() {
  return (
    <div className="print" aria-hidden="true">
      <div className="burst" />
      <svg viewBox="0 0 1440 740" preserveAspectRatio="none">
        <path fill="#3800cc" d="M340 740 1110 0h330v740Z" />
        <path fill="#5700f5" d="M525 740 1130 0h258L730 740Zm230 0L1440 87v127Z" />
        <path fill="#8029ff" d="M382 740 1118 0h36L502 740ZM752 740 1440 9v29Z" />
        <path fill="#2337ef" d="M1035 740 1440 204v536Z" />
        <path fill="#09071f" d="M550 740 987 200 608 740ZM1160 740l280-441v48ZM607 496 1070 0h-42Z" />
        <path fill="#8e5aff" d="M1000 320 1440 32v92ZM927 111 1017 0h11ZM574 603 249 740h60Z" />
        <path
          fill="#4400ef"
          d="M0 740 625 566 113 740ZM410 601 1091 0h-22ZM1093 442l347-168v-49ZM847 131 965 0h-27Z"
        />
        <path fill="#00ceff" d="M673 483 421 740h-25ZM1040 348l400-205v17ZM1206 130l190-130h26Z" />
        <path
          stroke="#b7a3ff"
          strokeWidth="1"
          d="M358 740 1110 0M1003 323l437-260M608 579 27 740M883 179 1037 0"
        />
      </svg>
      <div className="halftone" />
    </div>
  )
}

function HeroArt() {
  const { say, t } = useLocale()
  return (
    <div className="hero-art">
      <div className="satellite one" />
      <div className="satellite two" />
      <div className="satellite three" />
      <Spark className="distant" />
      <Spark className="distant second" />
      <img
        className="hero-person"
        src="/artwork/characters/gabriel-860.webp"
        srcSet="/artwork/characters/gabriel-540.webp 540w, /artwork/characters/gabriel-690.webp 690w, /artwork/characters/gabriel-860.webp 860w, /artwork/characters/gabriel-1254.webp 1254w"
        sizes="(max-width: 700px) 94vw, (min-width: 1740px) 1110px, 57vw"
        width="1254"
        height="1254"
        fetchPriority="high"
        alt={
          say(
            'Alter ego de Gabriel de jaqueta azul, com a mão aberta sob um cubo. ',
            'Gabriel’s illustrated alter ego in a blue jacket holding a floating cube. ',
          ) + t('artNote')
        }
      />
      <Crystal />
    </div>
  )
}

export function ProjectStrip() {
  const { t } = useLocale()
  return (
    <nav className="strip" aria-label={t('selected')}>
      <div className="wrapper strip-row">
        {projects.map((project, i) => (
          <Link key={project.slug} to={'/projects/' + project.slug}>
            <span className={'thumb thumb-' + project.slug}>
              <img
                alt=""
                loading="lazy"
                width="160"
                height="104"
                src={visual(['nocti-170', 'dashboard-280', 'coffee-240'][i])}
              />
            </span>
            <span className="strip-number">{project.number}</span>
            <span className="strip-name">{project.name}</span>
            <Icon name="diagonal" size={24} />
          </Link>
        ))}
      </div>
    </nav>
  )
}

export function Hero() {
  const poster = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = poster.current!
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('offscreen', !entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const { t, say } = useLocale()
  return (
    <section id="home" className="cover" aria-label={t('home')}>
      <div className="poster" ref={poster}>
        <CoverPrint />
        <div className="wrapper hero-layout">
          <div className="hero-copy">
            <div className="place micro">
              <Icon name="pin" size={17} />
              {profile.city}, {t('country')}
              <i aria-hidden="true" />
            </div>
            <h1 className="hero-title">
              <span>Gabriel</span>{' '}
              <span>
                Santoni
                <i aria-hidden="true" />
              </span>
            </h1>
            <p className="role">
              <i className="slashes" aria-hidden="true" />
              {t('role')}
            </p>
            <Link className="available" to="/#contact">
              {say('Disponível para estágio, vagas júnior e freelance', 'Open to internships, junior roles and freelance work')}
              <Icon name="diagonal" size={14} />
            </Link>
            <div className="actions">
              <Link to="/#projects" className="btn primary">
                {t('view')} <Icon name="downRight" />
              </Link>
              {profile.resume ? (
                <External href={profile.resume} className="btn outline">
                  {t('resume')} <Icon name="diagonal" size={18} />
                </External>
              ) : (
                <External href={profile.github} className="btn outline">
                  <Icon name="github" size={20} />
                  GitHub
                  <Icon name="diagonal" size={17} />
                </External>
              )}
            </div>
          </div>
          <HeroArt />
        </div>
        <span className="kana" aria-hidden="true">
          <span>+</span> サントーニ <i />
        </span>
      </div>
      <ProjectStrip />
    </section>
  )
}
