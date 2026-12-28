import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { art, illustration, showStudies } from '../data/art'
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
  const [params, setParams] = useSearchParams()
  const labels = {
    all: say('Todos', 'All'), traditional: say('Tradicional', 'Traditional'), digital: 'Digital',
    ...(showStudies && { design: say('Design gráfico', 'Graphic design') }),
    original: say('Autoral', 'Original'), fan: 'Fan art',
  }
  const requested = params.get('filter')
  const filter = requested && Object.hasOwn(labels, requested) ? requested : 'all'
  const Heading = standalone ? 'h1' : 'h2'
  const slides = art
    .filter((item, i) => standalone
      ? filter === 'all' || item.category === filter || item.kind === filter
      : i < 4)
    .map((item) => ({
      ...item, src: illustration(item.slug), title: item.title[lang], caption: item.caption[lang],
    }))
  return (
    <section className="studio section" id="artwork">
      <div className="wrapper">
        <SectionTag no="04">{showStudies ? say('Ilustração e design', 'Illustration & design') : say('Ilustração', 'Illustration')}</SectionTag>
        <div className="studio-intro">
          <Heading className="display" data-reveal>
            {say('Estúdio', 'Art')} <em>{say('de arte', 'studio')}</em>
          </Heading>
          <p>
            {say(
              'Uma coruja para a sala de aula da minha mãe, outra para o AURA. Aqui reuni meus personagens e desenhos de fã.',
              'One owl for my mother’s classroom, another for AURA. Here are my original characters and fan art.',
            )}
          </p>
        </div>
        {standalone && (
          <div className="filters">
            {Object.entries(labels).map(([key, title]) => (
              <button key={key} aria-pressed={filter === key}
                onClick={() => setParams(key === 'all' ? {} : { filter: key }, { preventScrollReset: true })}>
                {title}
              </button>
            ))}
          </div>
        )}
        <div className="gallery">
          {slides.map((slide, i) => (
            <Fragment key={slide.slug}>
              {import.meta.env.LOCAL_STUDIES && slide.slug === '10-minutes-david' && (
                <div className="collection">
                  <h2 className="subhead">10 MINUTES<em>.</em></h2>
                  <strong>{say('Estudos rápidos de composição gráfica.', 'Quick graphic composition studies.')}</strong>
                  <p>{say(
                    'Uma série de experimentos visuais produzidos no Canva em aproximadamente dez minutos, explorando composição, cor e tipografia a partir de referências da cultura pop.',
                    'A series of visual experiments made in Canva in about ten minutes each, exploring composition, color and typography through pop culture references.',
                  )}</p>
                  <p>{say(
                    'Estudos pessoais de composição gráfica realizados no Canva. A edição, a tipografia e a composição visual são de Gabriel Santoni. As imagens e os personagens utilizados pertencem aos respectivos autores e titulares. Os materiais de referência foram encontrados na internet durante a época de produção, e suas fontes originais não puderam ser recuperadas.',
                    'Personal graphic composition studies made in Canva. Editing, typography and visual composition by Gabriel Santoni. The images and characters belong to their respective creators and rights holders. The reference materials were found online when these studies were made, and their original sources could not be traced.',
                  )}</p>
                </div>
              )}
              <button data-kind={slide.category} onClick={() => setSelected(i)} aria-haspopup="dialog" data-reveal>
                <span className="frame">
                  <img
                    src={illustration(slide.slug, true)}
                    srcSet={illustration(slide.slug, true) + ' 420w, ' + slide.src + ' ' + slide.width + 'w'}
                    sizes={slide.category === 'design' ? '(max-width: 850px) 92vw, 45vw' : '(max-width: 850px) 45vw, 22vw'}
                    loading={standalone && i < 4 ? 'eager' : 'lazy'}
                    width={slide.width}
                    height={slide.height}
                    alt=""
                  />
                  <Icon name="expand" size={21} />
                </span>
                <span className="sr-only">{t('enlarge')} </span>
                <strong>{slide.title}</strong> <small>{labels[slide.kind]}</small>
              </button>
            </Fragment>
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
