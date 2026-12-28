import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { visual } from '../data/art'
import { archive, repository, type ArchiveProject, type WorkItem } from '../data/projects'
import type { TechnologyId } from '../data/technologies'
import { useLocale } from '../i18n'
import { External, Icon } from './Graphics'
import { ProjectArt } from './ProjectArt'
import { Tech } from './Tech'

function ArchiveArt({ work, full = false }: { work: ArchiveProject; full?: boolean }) {
  const { lang } = useLocale()
  const src = visual(work.cover.file + '-960')
  return (
    <img
      className="archive-art"
      src={src}
      srcSet={visual(work.cover.file + '-480') + ' 480w, ' + src + ' 960w'}
      sizes={full ? '(max-width: 800px) 96vw, 720px' : '(max-width: 700px) 90vw, (max-width: 1100px) 46vw, 38vw'}
      width="960"
      height="540"
      loading={full ? 'eager' : 'lazy'}
      decoding="async"
      alt={work.cover.alt[lang]}
    />
  )
}

function SourceLinks({ work }: { work: WorkItem }) {
  const { t } = useLocale()
  return (
    <>
      {work.repo && (
        <External className="text-link card-source" href={repository(work.repo)}>
          <Icon name="github" size={17} /> GitHub <span className="sr-only">{work.name}</span>
        </External>
      )}
      {work.preview && (
        <External className="text-link card-source" href={work.preview}>
          {t('preview')} <span className="sr-only">{work.name}</span><Icon name="diagonal" size={16} />
        </External>
      )}
    </>
  )
}

export function ProjectDialog({ work, onDismiss }: { work: ArchiveProject; onDismiss: () => void }) {
  const { t, lang, say } = useLocale()
  const lab = work.slug === 'smart'
    ? { file: 'smart40-production-line', caption: say('Planta SMART 4.0 no laboratório.', 'The SMART 4.0 plant in the lab.') }
    : work.slug === 'ronaldo'
      ? { file: 'industrial-automation-station', caption: say('Sensores e atuadores da estação de laboratório.', 'Sensors and actuators at the lab station.') }
      : null
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const node = dialog.current!
    const trigger = document.activeElement
    node.showModal()
    return () => {
      node.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onClick={(e) => { if (e.target === dialog.current) onDismiss() }}
    >
      <div className="dialog-bar">
        <span className="micro">{work.category[lang]}</span>
        <button type="button" className="icon-btn" aria-label={t('close')} onClick={onDismiss}>
          <Icon name="close" />
        </button>
      </div>
      <article>
        {lab ? (
          <figure className="lab-photo">
            <img src={visual(lab.file)} alt={lab.caption} loading="lazy" />
            <figcaption>{lab.caption}</figcaption>
          </figure>
        ) : <ArchiveArt work={work} full />}
        <div className="project-notes">
          <h2 id="project-title" className="subhead">{work.name}</h2>
          <Tech stack={work.stack} />
          <p>{work.detail[lang]}</p>
          <h3>{t('myRole')}</h3>
          <p>{work.role[lang]}</p>
          {work.repo && <div className="actions"><SourceLinks work={work} /></div>}
        </div>
      </article>
    </dialog>
  )
}

type CardProps = {
  work: WorkItem
  home?: boolean
  match?: TechnologyId
}

export function ProjectCard({ work, home = false, match }: CardProps) {
  const { t, lang, say } = useLocale()
  const [open, setOpen] = useState(false)
  const { search } = useLocation()
  const primary = work.kind === 'case'
  const number = primary ? work.number : String(archive.indexOf(work) + 1).padStart(2, '0')
  const Heading = home ? 'h4' : 'h2'
  const stack = work.stack.slice(0, 3)
  // Mesmo uma tecnologia da primeira fase deve ficar visível quando for o filtro.
  if (match && !stack.includes(match)) stack.splice(2, 1, match)

  return (
    <article className={'project-card feature-' + work.slug} data-slug={work.slug} data-kind={work.kind}>
      <div className="card-cover">
        {primary ? <ProjectArt project={work} /> : <ArchiveArt work={work} />}
        {primary && <b className="featured-flag micro">{t('selected')}</b>}
      </div>
      <div className="card-body">
        <div className="card-category micro">
          <b>{number}</b> <i className="slashes" aria-hidden="true" /> {work.category[lang]}
        </div>
        <Heading className="subhead">{work.name}</Heading>
        <p>{work.description[lang]}</p>
        <Tech stack={stack} />
        {primary && match && work.firstPhase?.stack.includes(match) && (
          <small>{say('Tecnologia da primeira fase', 'Technology from the first phase')}</small>
        )}
      </div>
      <div className="card-actions">
        {primary ? (
          <Link className="text-link card-action" to={'/projects/' + work.slug} state={{ catalog: search }}>
            {say('Estudo de caso', 'Case study')} <span className="sr-only">{work.name}</span><Icon name="right" size={18} />
          </Link>
        ) : (
          <button className="text-link card-action" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            {say('Ver detalhes', 'View details')} <span className="sr-only">{work.name}</span><Icon name="plus" size={18} />
          </button>
        )}
        <SourceLinks work={work} />
      </div>
      {open && !primary && <ProjectDialog work={work} onDismiss={() => setOpen(false)} />}
    </article>
  )
}

export function Archive() {
  const { t } = useLocale()
  return (
    <section className="archive" id="archive" aria-labelledby="archive-title">
      <div className="archive-head" data-reveal>
        <h3 className="display" id="archive-title">{t('more')}<em>.</em></h3>
        <Link className="btn solid" to="/projects">
          {t('archiveLink')} <Icon name="diagonal" size={18} />
        </Link>
      </div>
      <div className="archive-grid">
        {archive.map((work) => <ProjectCard key={work.slug} work={work} home />)}
      </div>
    </section>
  )
}
