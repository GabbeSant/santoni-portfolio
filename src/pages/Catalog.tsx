import { useRef } from 'react'
import { useSearchParams } from 'react-router'
import { Icon, SectionTag } from '../components/Graphics'
import { ProjectCard } from '../components/ProjectCard'
import { allTechnologies, areas, catalog, type Area, type WorkItem } from '../data/projects'
import { technologies } from '../data/technologies'
import { useLocale } from '../i18n'
import type { Language } from '../data/profile'

const categories = (Object.keys(areas) as Area[]).filter((key) =>
  catalog.some((work) => work.areas.includes(key)),
)
const tools = [...new Set(catalog.flatMap(allTechnologies))]
const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
function searchable(work: WorkItem, lang: Language) {
  return normalize([
    work.name, work.category[lang], work.description[lang], work.role[lang],
    ...work.areas.map((key) => areas[key][lang]),
    ...allTechnologies(work).map((id) => technologies[id].name[lang]),
  ].join(' '))
}

export function Catalog() {
  const { t, say, lang } = useLocale()
  const [params, setParams] = useSearchParams()
  const search = useRef<HTMLInputElement>(null)
  const category = categories.find((key) => key === params.get('category'))
  const tech = tools.find((id) => id === params.get('tech'))
  const view = params.get('view') === 'list' ? 'list' : 'grid'
  const q = params.get('q') ?? ''
  const matches = catalog.filter((work) =>
    (!tech || allTechnologies(work).includes(tech)) && (!q || searchable(work, lang).includes(normalize(q))),
  )
  const results = matches.filter((work) => !category || work.areas.includes(category))
  const label = (count: number) => count === 1 ? say('projeto', 'project') : say('projetos', 'projects')
  function change(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  function reset() {
    setParams(view === 'list' ? { view } : {}, { replace: true })
    if (search.current) {
      search.current.value = ''
      search.current.focus()
    }
  }

  return (
    <section className="wrapper catalog" id="projects">
      <SectionTag no={String(catalog.length).padStart(2, '0')}>{t('archive')}</SectionTag>
      <h1 className="display">{t('projects')}<em>.</em></h1>
      <div className="catalog-tools" role="search" aria-label={t('projects')}>
        <label className="search-field">
          <Icon name="search" />
          <input
            type="search"
            ref={search}
            defaultValue={q}
            onChange={(event) => change('q', event.target.value)}
            placeholder={say('Buscar por projeto ou tecnologia', 'Search projects or technologies')}
            aria-label={say('Buscar projetos', 'Search projects')}
          />
        </label>
        <select
          name="tech"
          aria-label={say('Filtrar por tecnologia', 'Filter by technology')}
          value={tech ?? ''}
          onChange={(event) => change('tech', event.target.value)}
        >
          <option value="">{say('Todas as tecnologias', 'All technologies')}</option>
          {[...tools].sort((a, b) => technologies[a].name[lang].localeCompare(technologies[b].name[lang], lang)).map((id) => (
            <option key={id} value={id}>{technologies[id].name[lang]}</option>
          ))}
        </select>
        <div className="view-switch" role="group" aria-label={say('Visualização', 'View')}>
          {(['grid', 'list'] as const).map((mode) => (
            <button
              key={mode}
              data-view={mode}
              aria-pressed={view === mode}
              onClick={() => change('view', mode === 'grid' ? '' : mode)}
            >
              <Icon name={mode} size={18} />
              {mode === 'grid' ? say('Grade', 'Grid') : say('Lista', 'List')}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-rail" role="group" aria-label={say('Categoria', 'Category')}>
        {([undefined, ...categories]).map((key) => (
          <button
            key={key ?? 'all'}
            data-category={key ?? 'all'}
            aria-pressed={category === key}
            onClick={() => change('category', key ?? '')}
          >
            {key ? areas[key][lang] : say('Todos', 'All')}
            <small aria-hidden="true">{key ? matches.filter((work) => work.areas.includes(key)).length : matches.length}</small>
          </button>
        ))}
      </div>
      <div className="catalog-count">
        <span className="micro" role="status">
          {results.length} {say('de', 'of')} {catalog.length} {label(catalog.length)}
        </span>
        {(tech || category || q) && (
          <button className="text-link" onClick={reset}>
            <Icon name="close" size={16} />{say('Limpar filtros', 'Clear filters')}
          </button>
        )}
      </div>
      <div className="catalog-results" id="archive" data-view={view}>
        {results.map((work) => <ProjectCard key={work.slug} work={work} match={tech} />)}
      </div>
      {!results.length && (
        <div className="empty-catalog">
          <h2 className="subhead">{say('Nenhum projeto encontrado.', 'No projects found.')}</h2>
          <p>{say('Tente outra palavra ou remova um dos filtros.', 'Try a different word or remove a filter.')}</p>
        </div>
      )}
    </section>
  )
}
