import { Link } from 'react-router'
import { Archive } from './ProjectCard'
import { Tech } from './Tech'
import { projects, repository, type Project } from '../data/projects'
import { ProjectArt } from './ProjectArt'
import { useLocale } from '../i18n'
import { External, Icon, SectionTag } from './Graphics'

export function CaseLinks({ project, detail = false }: { project: Project; detail?: boolean }) {
  const { t } = useLocale()
  return (
    <div className="actions case-links">
      {!detail && (
        <Link className="btn solid" to={'/projects/' + project.slug}>
          {t('case')} <Icon name="right" />
        </Link>
      )}
      <External href={repository(project.repo)} className="text-link">
        <Icon name="github" size={18} />
        GitHub
        <Icon name="diagonal" size={16} />
      </External>
      {project.preview && (
        <External href={project.preview} className="text-link">
          {t('preview')} <Icon name="diagonal" size={16} />
        </External>
      )}
    </div>
  )
}

export function Projects() {
  const { lang, t } = useLocale()
  return (
    <section className="work wrapper section" id="projects">
      <SectionTag no="01">{t('selected')}</SectionTag>
      <div className="work-header">
        <h2 className="display" data-reveal>
          {t('projects')}
          <em>.</em>
        </h2>
        <a className="text-link" href="#archive">
          {t('more')} <Icon name="down" size={19} />
        </a>
      </div>
      {projects.map((p) => (
        <article className={'feature feature-' + p.slug} key={p.slug}>
          <Link
            to={'/projects/' + p.slug}
            className="feature-link"
            aria-label={t('case') + ' ' + p.name}
            data-reveal
          >
            <ProjectArt project={p} />
            <span className="media-arrow">
              <Icon name="diagonal" />
            </span>
          </Link>
          <div className="feature-content">
            <div className="micro">
              <b>{p.number} /</b> {p.category[lang]}
            </div>
            <h3 className="display">{p.name}</h3>
            <Tech stack={p.stack.slice(0, 3)} />
            <p>{p.description[lang]}</p>
            <p className="credit">
              <strong>{t('myRole')}</strong> {p.role[lang]}
            </p>
            <CaseLinks project={p} />
          </div>
        </article>
      ))}
      <Archive />
    </section>
  )
}
