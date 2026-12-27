import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { art, illustration } from '../data/art'
import { useLocale } from '../i18n'
import { Icon, SectionTag } from './Graphics'

export type Slide = { src: string; title: string; caption: string }

export function Lightbox({
  slides,
  initial,
  onDismiss,
}: {
  slides: Slide[]
  initial: number
  onDismiss: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(initial)
  const { t } = useLocale()
  const photo = slides[index]
  function advance(delta: number) {
    setIndex((prev) => (prev + delta + slides.length) % slides.length)
  }
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="slide-title"
      className="lightbox"
      onClose={onDismiss}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') advance(-1)
        if (e.key === 'ArrowRight') advance(1)
      }}
    >
      <button className="icon-btn close" onClick={() => dialog.current?.close()} aria-label={t('close')}>
        <Icon name="close" />
      </button>
      <figure>
        <img className="big-art" src={photo.src} alt={photo.caption} />
        <figcaption aria-live="polite">
          <button className="icon-btn" onClick={() => advance(-1)} aria-label={t('previous')}>
            <Icon name="left" />
          </button>
          <div>
            <span>
              {index + 1} / {slides.length}
            </span>{' '}
            <strong id="slide-title">{photo.title}</strong>
            <p>{photo.caption}</p>
          </div>
          <button className="icon-btn" onClick={() => advance(1)} aria-label={t('forward')}>
            <Icon name="right" />
          </button>
        </figcaption>
      </figure>
    </dialog>
  )
}

export function Gallery({ standalone = false }: { standalone?: boolean }) {
  const { t, lang, say } = useLocale()
  const [selected, setSelected] = useState<number | null>(null)
  const [filter, setFilter] = useState(0)
  const Heading = standalone ? 'h1' : 'h2'
  const slides = art
    .map(([slug, name, caption], i) => ({
      slug,
      src: illustration(slug),
      title: name,
      caption: caption[lang],
      type: i === 0 ? say('Personagem original', 'Original character') : 'Fan art',
    }))
    .filter((item, i) =>
      standalone ? filter === 0 || (filter === 1) === (item.slug === 'nocti') : i < 4,
    )
  return (
    <section className="studio section" id="artwork">
      <div className="wrapper">
        <SectionTag no="04">{say('Ilustração', 'Illustration')}</SectionTag>
        <div className="studio-intro">
          <Heading className="display" data-reveal>
            {say('Estúdio', 'Art')} <em>{say('de arte', 'studio')}</em>
          </Heading>
          <p>
            {say(
              'Antes das interfaces, vieram os personagens. Aqui estão meus desenhos, entre estudos de personagens que admiro e um esboço da Nocti.',
              'Before interfaces came characters. These are my drawings, from studies of characters I admire to an early sketch of Nocti.',
            )}
          </p>
        </div>
        {standalone && (
          <div className="filters">
            {[say('Tudo', 'All'), say('Autoral', 'Original'), 'Fan art'].map((title, i) => (
              <button key={title} aria-pressed={filter === i} onClick={() => setFilter(i)}>
                {title}
              </button>
            ))}
          </div>
        )}
        <div className="gallery">
          {slides.map((slide, i) => (
            <button key={slide.slug} onClick={() => setSelected(i)} aria-haspopup="dialog" data-reveal>
              <span className="frame">
                <img
                  src={illustration(slide.slug, true)}
                  srcSet={illustration(slide.slug, true) + ' 420w, ' + slide.src + ' 740w'}
                  sizes="(max-width: 700px) 45vw, 22vw"
                  loading={standalone && i < 4 ? 'eager' : 'lazy'}
                  width="420"
                  height={slide.slug === 'shadows' ? 420 : slide.slug === 'sonic-exe' ? 600 : 560}
                  alt=""
                />
                <Icon name="expand" size={21} />
              </span>
              <span className="sr-only">{t('enlarge')} </span>
              <strong>{slide.title}</strong> <small>{slide.type}</small>
            </button>
          ))}
        </div>
        {standalone ? (
          <p className="attribution">
            {say(
              'Os personagens das fan arts pertencem aos respectivos criadores. As ilustrações de Gabriel, do ouriço e da capa do CaféSerra usadas no site são provisórias e foram geradas por IA.',
              'Fan art characters belong to their respective creators. The site’s illustrations of Gabriel and the hedgehog and the CaféSerra cover are temporary AI-generated artwork.',
            )}
          </p>
        ) : (
          <Link className="btn solid" to="/artwork">
            {t('gallery')} <Icon name="right" />
          </Link>
        )}
        {selected !== null && (
          <Lightbox slides={slides} initial={selected} onDismiss={() => setSelected(null)} />
        )}
      </div>
    </section>
  )
}
