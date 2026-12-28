import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useLocale } from '../i18n'
import { illustration, visual } from '../data/art'
import { projects, repository, type Project } from '../data/projects'
import { External, Icon, SectionTag } from '../components/Graphics'
import { ProjectArt } from '../components/ProjectArt'
import { CaseLinks } from '../components/Projects'
import { Tech } from '../components/Tech'
import { Lightbox, type Slide } from '../components/Gallery'

function Evidence({ slug }: { slug: Project['slug'] }) {
  const { say, t } = useLocale()
  const [selected, setSelected] = useState<number | null>(null)
  const slides: Slide[] =
    slug === 'aura'
      ? [
          {
            src: illustration('aura-nocti-original'),
            title: say('O desenho', 'The drawing'),
            caption: say(
              'Criei a Nocti para o AURA. Os óculos grandes e a capa azul destacam a silhueta da coruja roxa.',
              'I created Nocti for AURA. Oversized glasses and a blue cape define the purple owl’s silhouette.',
            ),
          },
          {
            src: visual('aura-wooden-prototype'),
            title: say('A montagem', 'Assembly'),
            caption: say(
              'Na estrutura de madeira, a Nocti fica entre Mobi e Luno, sobre os pontos de luz.',
              'On the wooden enclosure, Nocti sits between Mobi and Luno above the lights.',
            ),
          },
          {
            src: visual('aura-physical-prototype-1100'),
            title: say('O protótipo', 'The prototype'),
            caption: say(
              'Mobi, Nocti e Luno na apresentação do grupo, com os LEDs ligados.',
              'Mobi, Nocti and Luno in our team presentation, with the LEDs lit.',
            ),
          },
          {
            src: visual('profile-1366'),
            title: say('No aplicativo', 'In the app'),
            caption: say(
              'A personagem em 3D na seleção de atividades. Modelagem com apoio de IA.',
              'The 3D character on the activity selection screen. Modeling assisted by AI.',
            ),
          },
          {
            src: visual('aura-site-1366'),
            title: say('O site', 'The website'),
            caption: say(
              'Página inicial do site reformulado em 2026 com assistência de IA.',
              'Home page of the website redesigned in 2026 with AI assistance.',
            ),
          },
        ]
      : [
          {
            src: visual('dashboard-1366'),
            title: say('Painel', 'Dashboard'),
            caption: say(
              'Indicadores e ordens que precisam de atenção.',
              'Indicators and work orders requiring attention.',
            ),
          },
          {
            src: visual('inventory-1366'),
            title: say('Inventário', 'Inventory'),
            caption: say(
              'Busca e filtros de equipamentos na base de demonstração.',
              'Searching and filtering assets in the demo database.',
            ),
          },
          {
            src: visual('order-1366'),
            title: say('Ordem de serviço', 'Work order'),
            caption: say(
              'Detalhe da ordem vinculada ao chamado de origem.',
              'Work order detail with a link to the original request.',
            ),
          },
        ]
  return (
    <section className="evidence">
      <h2 className="subhead">
        {slug === 'aura'
          ? say('Do desenho ao protótipo', 'From drawing to prototype')
          : say('Por dentro do sistema', 'Inside the system')}
      </h2>
      <div>
        {slides.map(({ src, title }, i) => (
          <button
            type="button"
            key={src}
            onClick={() => setSelected(i)}
            aria-label={t('enlarge') + ' ' + title}
            aria-haspopup="dialog"
          >
            <img loading="lazy" width="560" height="360" src={src} alt="" />
            <span>
              {title} <Icon name="expand" size={18} />
            </span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <Lightbox slides={slides} initial={selected} onDismiss={() => setSelected(null)} />
      )}
    </section>
  )
}

function Pipeline() {
  const { say } = useLocale()
  const [main, setMain] = useState(false)
  const [step, setStep] = useState(0)
  const branch = main ? 'main' : 'develop'
  const environment = main ? say('produção', 'production') : say('homologação', 'staging')
  const stages = [
    [
      'GitHub',
      say(
        'Um push na branch ' + branch + ' inicia o fluxo de ' + environment + '.',
        'A push to ' + branch + ' starts the ' + environment + ' workflow.',
      ),
    ],
    [
      'Actions',
      say(
        'O job de build monta a imagem Docker com Nginx. Ele testa a página nos modos local, homologação e produção.',
        'The build job creates a Docker image with Nginx, then tests local, staging and production modes.',
      ),
    ],
    [
      'Docker Hub',
      say(
        'O job recupera a imagem validada e publica as versões com as tags do commit e da branch ' +
          branch +
          '.',
        'The job restores the tested image and publishes it with tags for the commit and the ' +
          branch +
          ' branch.',
      ),
    ],
    [
      'AWS EC2',
      say(
        'A instância de ' +
          environment +
          ' atualiza o contêiner. A verificação externa confere o conteúdo da resposta HTTP.',
        'The ' +
          environment +
          ' instance updates the container. An external check verifies the HTTP response body.',
      ),
    ],
  ]
  return (
    <section className="pipeline">
      <h2 className="subhead">{say('Do código ao ambiente', 'From code to deployment')}</h2>
      <div className="filters">
        {['develop', 'main'].map((label, i) => (
          <button key={label} aria-pressed={Number(main) === i} onClick={() => setMain(i === 1)}>
            {label}
          </button>
        ))}
      </div>
      <ol>
        {stages.map(([name], i) => (
          <li key={name}>
            <button aria-pressed={i === step} onClick={() => setStep(i)}>
              <small>0{i + 1}</small>
              {name}
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        <strong>
          {branch} → {environment}
        </strong>
        <p>{stages[step][1]}</p>
      </div>
    </section>
  )
}

export function Case({ project }: { project: Project }) {
  const { t, lang, say } = useLocale()
  const { state } = useLocation()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article className={'case-page wrapper feature-' + project.slug}>
      <Link to={'/projects' + (state?.catalog ?? '')} className="text-link">
        <Icon name="left" size={18} />
        {t('archiveLink')}
      </Link>
      <div className="case-head">
        <div>
          <SectionTag no={project.number}>{project.category[lang]}</SectionTag>
          <h1 className="display">{project.name}</h1>
          <p>{project.description[lang]}</p>
          <Tech stack={project.stack} />
          <CaseLinks project={project} detail />
        </div>
        <figure>
          <ProjectArt project={project} eager groupPortrait />
          <figcaption>
            {project.slug === 'aura'
              ? say(
                  'Nocti, Mobi e Luno • Nocti modelada com apoio de IA',
                  'Nocti, Mobi and Luno • AI-assisted modeling of Nocti',
                )
              : project.slug === 'hemec'
                ? say('Captura real com dados de demonstração', 'Screenshot with sample data')
                : t('artNote')}
          </figcaption>
        </figure>
      </div>
      <div className="contribution">
        <h2>{t('myRole')}</h2>
        <p>{project.role[lang]}</p>
      </div>
      <div className="case-copy">
        <section>
          <h2>{say('O desafio', 'The challenge')}</h2>
          <p>{project.problem[lang]}</p>
        </section>
        <section>
          <h2>{say('A solução', 'The solution')}</h2>
          <p>{project.solution[lang]}</p>
        </section>
      </div>
      {project.slug === 'cafeserra' ? <Pipeline /> : <Evidence slug={project.slug} />}
      <div className="case-copy">
        <section>
          <h2>{say('Arquitetura', 'Architecture')}</h2>
          <p>{project.architecture[lang]}</p>
          {project.firstPhase && (
            <External className="text-link" href={repository(project.firstPhase.repo)}>
              {say('Primeira API em Python', 'First Python API')} <Icon name="diagonal" size={16} />
            </External>
          )}
        </section>
        <section>
          <h2>{say('Processo e decisões', 'Process and decisions')}</h2>
          <p>{project.decision[lang]}</p>
        </section>
        <section>
          <h2>{say('Resultado', 'Outcome')}</h2>
          <p>{project.outcome[lang]}</p>
        </section>
        <section>
          <h2>{say('O que aprendi', 'What I learned')}</h2>
          <p>{project.lesson[lang]}</p>
        </section>
      </div>
      <Link className="next-project" to={'/projects/' + next.slug} state={state}>
        <span className="micro">
          {t('next')} / {next.number}
        </span>
        <strong className="display">{next.name}</strong>
        <Icon name="right" size={52} />
      </Link>
    </article>
  )
}
