import { Link } from 'react-router'
import { archive, projects, repository, type Project } from '../data/projects'
import { visual } from '../data/art'
import { useLocale } from '../i18n'
import { External, Icon, SectionTag, Spark } from './Graphics'

export function ProjectArt({
  project,
  eager = false,
  groupPortrait = false,
}: {
  project: Project
  eager?: boolean
  groupPortrait?: boolean
}) {
  const { say, t } = useLocale()
  const loading = eager ? 'eager' : 'lazy'
  return (
    <div className={'project-art ' + project.slug}>
      {project.slug === 'aura' && (
        <>
          <Spark />
          <Spark />
          <Spark />
          <img
            src={visual(groupPortrait ? 'friends-940' : 'nocti-620')}
            className={groupPortrait ? 'group-portrait' : undefined}
            width={groupPortrait ? 940 : 620}
            height={groupPortrait ? 940 : 915}
            loading={loading}
            alt={
              groupPortrait
                ? say('Nocti, Mobi e Luno', 'Nocti, Mobi and Luno')
                : say(
                    'Nocti, a coruja roxa com óculos e capa azul do AURA.',
                    'Nocti, AURA’s purple owl with glasses and a blue cape.',
                  )
            }
          />
        </>
      )}
      {project.slug === 'hemec' && (
        <img
          width="1366"
          height="850"
          loading={loading}
          src={visual('dashboard-1366')}
          srcSet={visual('dashboard-780') + ' 780w, ' + visual('dashboard-1366') + ' 1366w'}
          sizes="(max-width: 760px) 88vw, 47vw"
          alt={say(
            'Painel do HEMEC com indicadores de manutenção e ordens recentes.',
            'HEMEC dashboard showing maintenance indicators and recent work orders.',
          )}
        />
      )}
      {project.slug === 'cafeserra' && (
        <img
          width="1440"
          height="960"
          loading={loading}
          src={visual('coffee-1440')}
          srcSet={visual('coffee-720') + ' 720w, ' + visual('coffee-1440') + ' 1440w'}
          sizes="(max-width: 760px) 95vw, 50vw"
          alt={
            say('Uma xícara de café entre montanhas. ', 'A coffee cup framed by mountains. ') +
            t('artNote')
          }
        />
      )}
    </div>
  )
}

export function Tech({ project, all = false }: { project: Project; all?: boolean }) {
  const { t } = useLocale()
  return (
    <ul className="tech" aria-label={t('stack')}>
      {(all ? project.stack : project.stack.slice(0, 3)).map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  )
}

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

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const { lang, t, say } = useLocale()
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section className="work wrapper section" id="projects">
      <SectionTag no="01">{t('selected')}</SectionTag>
      <div className="work-header">
        <Heading className="display" data-reveal>
          {t('projects')}
          <em>.</em>
        </Heading>
        <a className="text-link" href="#archive">
          {t('more')} <Icon name="down" size={19} />
        </a>
      </div>
      {projects.map((p, i) => (
        <article className={'feature feature-' + p.slug} key={p.slug}>
          <Link
            to={'/projects/' + p.slug}
            className="feature-link"
            aria-label={t('case') + ' ' + p.name}
            data-reveal
          >
            <ProjectArt project={p} eager={standalone && !i} />
            <span className="media-arrow">
              <Icon name="diagonal" />
            </span>
          </Link>
          <div className="feature-content">
            <div className="micro">
              <b>{p.number} /</b> {p.category[lang]}
            </div>
            <h3 className="display">{p.name}</h3>
            <Tech project={p} />
            <p>{p.description[lang]}</p>
            <p className="credit">
              <strong>{t('myRole')}</strong> {p.role[lang]}
            </p>
            <CaseLinks project={p} />
          </div>
        </article>
      ))}
      <div className="archive" id="archive">
        <div className="archive-head">
          <h3 className="subhead">{t('more')}</h3>
          {!standalone && (
            <Link className="text-link" to="/projects">
              {t('archiveLink')} <Icon name="diagonal" size={17} />
            </Link>
          )}
        </div>
        {archive.map(([title, repo, stack, description]) => (
          <div className="archive-entry" key={title}>
            <h4>{title}</h4>
            <span>{stack}</span>
            <p>{description[lang]}</p>
            {repo ? (
              <External className="text-link" href={repository(repo)}>
                GitHub <Icon name="diagonal" size={17} />
              </External>
            ) : (
              <small>{say('Estudo em laboratório', 'Lab exercise')}</small>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
