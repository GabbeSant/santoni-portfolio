import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { categories, categoryIds, skillIds, skills, type Category, type SkillId } from '../data/technologies'
import { references, relatedProjects, type ArchiveProject } from '../data/projects'
import { useLocale } from '../i18n'
import { Crystal } from '../three/Crystal'
import { External, Icon, SectionTag } from './Graphics'
import { ProjectDialog } from './ProjectCard'
import { TechIcon } from './Tech'

type Filter = 'all' | Category
const filters: Filter[] = ['all', ...categoryIds]
const byCategory = (filter: Filter) =>
  filter === 'all' ? skillIds : skillIds.filter((id) => skills[id].category === filter)

export function Skills() {
  const { t, say, lang } = useLocale()
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<SkillId>(skillIds[0])
  const [project, setProject] = useState<ArchiveProject | null>(null)
  const grid = useRef<HTMLDivElement>(null)
  const detail = useRef<HTMLDivElement>(null)
  const reveal = useRef(false)
  const visible = byCategory(filter)
  const selected = skills[active]
  const index = visible.indexOf(active)
  const label = (key: Filter) => key === 'all' ? say('Todas', 'All') : categories[key][lang]

  // No celular, preserve as primeiras tecnologias acima do detalhe.
  useLayoutEffect(() => {
    if (!reveal.current || !grid.current || !detail.current) return
    reveal.current = false
    const button = grid.current.querySelector('button[aria-pressed=true]')!
    const bounds = button.getBoundingClientRect()
    const panel = detail.current.getBoundingClientRect()
    const header = document.querySelector('header')!.offsetHeight
    if (bounds.top < header || bounds.bottom > innerHeight ||
        (panel.top >= bounds.bottom && panel.bottom > innerHeight)) {
      button.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [active])

  function move(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = grid.current!.querySelectorAll('button')
    const columns = Array.from(buttons).filter((btn) => btn.offsetTop === buttons[0].offsetTop).length
    const destination: Record<string, number> = {
      ArrowRight: index + 1, ArrowLeft: index - 1, ArrowUp: index - columns,
      ArrowDown: index + columns, Home: 0, End: visible.length - 1,
    }
    if (!Object.hasOwn(destination, event.key)) return
    event.preventDefault()
    const next = Math.min(Math.max(0, destination[event.key]), visible.length - 1)
    reveal.current = next !== index
    setActive(visible[next])
    buttons[next].focus({ preventScroll: true })
  }

  return (
    <section id="skills" className="skills section" aria-labelledby="skills-title">
      <div className="wrapper">
        <div className="skills-heading">
          <div>
            <SectionTag no="02">{t('skills')}</SectionTag>
            <h2 id="skills-title" className="display" data-reveal>
              {say('Na prática', 'In practice')}<em>.</em>
            </h2>
          </div>
          <p>{say('Escolha uma tecnologia e veja os projetos.', 'Pick a technology to explore the projects.')}</p>
        </div>
        <div className="skill-filters filter-rail" role="group" aria-label={say('Filtrar competências', 'Filter skills')}>
          {filters.map((key) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key)
                setActive(byCategory(key)[0])
              }}
            >
              {label(key)} <small aria-hidden="true">{byCategory(key).length}</small>
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {label(filter)} · {visible.length} {say('competências', 'skills')}
        </span>
        <div
          className="skill-board"
          data-filtered={filter !== 'all'}
          style={{ '--row3': 2 + Math.floor(index / 3), '--row4': 2 + Math.floor(index / 4), '--row5': 2 + Math.floor(index / 5) } as CSSProperties}
        >
          <div
            ref={grid}
            className="skill-grid"
            role="toolbar"
            aria-label={say('Tecnologias. Use as setas para explorar.', 'Technologies. Use the arrow keys to explore.')}
            onKeyDown={move}
          >
            {visible.map((id) => (
              <button
                key={id}
                aria-pressed={id === active}
                aria-controls="skill-info"
                tabIndex={id === active ? 0 : -1}
                onClick={() => {
                  reveal.current = active !== id
                  setActive(id)
                }}
              >
                <TechIcon id={id} size={40} />
                <span>{skills[id].name[lang]}</span>
              </button>
            ))}
          </div>
          <div className="skill-inspector" ref={detail}>
            <div className="skill-scene">
              <Crystal pieces category={selected.category} technology={active} />
            </div>
            <div className="skill-detail" id="skill-info" aria-live="polite" aria-atomic="true">
              <div className="skill-copy" key={active}>
                <div className="skill-title">
                  <span className="micro">{categories[selected.category][lang]} · {selected.context[lang]}</span>
                  <h3 className="subhead">{selected.name[lang]}</h3>
                </div>
                <p>{selected.description[lang]}</p>
              </div>
              <div className="skill-links">
                {relatedProjects(active).map((work) => work.kind === 'case' ? (
                  <Link className="text-link" key={work.slug} to={'/projects/' + work.slug}>
                    {work.name} <Icon name="right" size={16} />
                  </Link>
                ) : (
                  <button className="text-link" key={work.slug} aria-haspopup="dialog" onClick={() => setProject(work)}>
                    {work.name} <Icon name="plus" size={16} />
                  </button>
                ))}
                {references.filter((item) => item.skills.includes(active)).map(({ label, href }) =>
                  href.startsWith('/') ? (
                    <Link className="text-link" key={href} to={href}>{label[lang]} <Icon name="right" size={16} /></Link>
                  ) : (
                    <External className="text-link" key={href} href={href}>{label[lang]} <Icon name="diagonal" size={16} /></External>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
        {project && <ProjectDialog work={project} onDismiss={() => setProject(null)} />}
      </div>
    </section>
  )
}
