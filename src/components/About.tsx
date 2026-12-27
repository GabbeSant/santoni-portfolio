import { useState } from 'react'
import { Link } from 'react-router'
import { copy as c, profile } from '../data/profile'
import { illustration } from '../data/art'
import { useLocale } from '../i18n'
import { Crystal } from '../three/Crystal'
import { Icon, Mark, SectionTag, Spark } from './Graphics'

const skills = [
  [
    c('Front-end', 'Front-end'),
    'React · JavaScript · TypeScript · HTML · CSS',
    c(
      'No HEMEC, conectei o inventário à abertura de chamados. Neste portfólio, uso React com TypeScript para organizar as páginas e interações.',
      'On HEMEC, I connected inventory to service requests. For this portfolio I use React and TypeScript to organize the pages and interactions.',
    ),
    'hemec',
  ],
  [
    c('Back-end', 'Back-end'),
    'Java · Spring Boot · Python · FastAPI · Flask',
    c(
      'A evolução do HEMEC me deu contato com dois caminhos para a mesma API, primeiro em Python e depois em Java. Também estudo Flask.',
      'HEMEC introduced me to two ways to build an API, first in Python and then in Java. I also study Flask.',
    ),
    'hemec',
  ],
  [
    c('Dados', 'Data'),
    'SQL · SQLite · H2 · JPA',
    c(
      'O histórico de um equipamento no HEMEC depende das relações entre patrimônio, chamados, ordens e atendimentos.',
      'An asset’s history in HEMEC depends on relationships between equipment, requests, work orders and service entries.',
    ),
    'hemec',
  ],
  [
    c('Cloud e DevOps', 'Cloud & DevOps'),
    'Docker · GitHub Actions · AWS EC2 · Git',
    c(
      'No CaféSerra, usei as branches para definir o caminho da imagem até homologação ou produção.',
      'On CaféSerra, I used branches to route a container image to staging or production.',
    ),
    'cafeserra',
  ],
  [
    c('Automação e integração', 'Automation & integration'),
    'CLP · Rockwell · Node-RED',
    c(
      'No RonaldoV4, trabalhei com sequenciamento e classificação de peças. Também tive contato com Node-RED em projetos de integração.',
      'I worked on sequencing and sorting parts in RonaldoV4. Integration projects also introduced me to Node-RED.',
    ),
    '',
  ],
  [
    c('Direção de arte', 'Art direction'),
    c('Desenho · Personagens · Identidade visual', 'Drawing · Characters · Visual identity'),
    c(
      'No AURA, planejei a identidade do projeto e desenhei a coruja que reaparece no aplicativo e no protótipo físico.',
      'I planned AURA’s visual identity and drew the owl that appears both in the app and on the physical prototype.',
    ),
    'aura',
  ],
] as const

export function Intro() {
  const { say } = useLocale()
  return (
    <section className="intro section wrapper">
      <div className="intro-mark" aria-hidden="true">
        <Mark />
        <Spark />
      </div>
      <div>
        <h2 data-reveal>
          {say('Desenho desde criança.', 'I’ve drawn since I was a kid.')}{' '}
          <em>{say('Hoje também escrevo código.', 'Now I write code, too.')}</em>
        </h2>
        <p>
          {say(
            'Sou o Gabriel, estudante de Análise e Desenvolvimento de Sistemas em São Paulo. Gosto de acompanhar um projeto desde o primeiro esboço até a interface funcionando. No AURA, esse esboço foi uma coruja.',
            'I’m Gabriel, a Systems Analysis and Development student in São Paulo. I like following a project from the first sketch to a working interface. For AURA, that sketch was an owl.',
          )}
        </p>
      </div>
    </section>
  )
}

export function Skills() {
  const { say, lang, t } = useLocale()
  const [opened, setOpened] = useState<number | null>(0)
  return (
    <section className="skills section">
      <div className="wrapper">
        <div className="skills-visual">
          <SectionTag no="02">{t('skills')}</SectionTag>
          <h2 className="display" data-reveal>
            {say('Na prática', 'In practice')}
            <em>.</em>
          </h2>
          <Crystal pieces />
        </div>
        <div className="skill-list">
          {skills.map(([title, stack, evidence, link], i) => (
            <div key={i} className="skill">
              <h3>
                <button
                  aria-expanded={opened === i}
                  aria-controls={'skill-' + i}
                  onClick={() => setOpened(opened === i ? null : i)}
                >
                  {title[lang]} <Icon name="plus" />
                </button>
              </h3>
              <div id={'skill-' + i} hidden={opened !== i}>
                <b>{typeof stack === 'string' ? stack : stack[lang]}</b>
                <p>{evidence[lang]}</p>
                <Link className="text-link" to={link ? '/projects/' + link : '/projects#archive'}>
                  {link ? t('case') : t('archive')} <Icon name="diagonal" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Story() {
  const { say, t } = useLocale()
  return (
    <section id="about" className="section story wrapper">
      <div>
        <SectionTag no="03">{t('about')}</SectionTag>
        <h2 className="display" data-reveal>
          {t('story')}
          <em>.</em>
        </h2>
        <ol>
          <li>
            <h3>{say('Papel e lápis', 'Pencil and paper')}</h3>
            <p>
              {say(
                'Cresci desenhando personagens de videogames e animações japonesas. Estudei desenho por dois anos e continuei experimentando no papel e no digital.',
                'I grew up drawing characters from games and Japanese animation. I studied drawing for two years and kept experimenting on paper and digitally.',
              )}
            </p>
          </li>
          <li>
            <h3>{say('Do SESI ao técnico', 'From SESI to technical school')}</h3>
            <p>
              {say(
                'Entrei no SESI no quinto ano. Conquistei uma bolsa que cobriu as mensalidades até o fim do ensino médio. No técnico em Desenvolvimento de Sistemas, juntei desenho e tecnologia no AURA.',
                'I joined SESI in fifth grade and earned a scholarship that covered tuition through high school. In my Systems Development course I brought drawing and technology together in AURA.',
              )}
            </p>
          </li>
          <li>
            <h3>{say('Hoje, no SENAI', 'Today at SENAI')}</h3>
            <p>
              {say(
                'Na graduação em Análise e Desenvolvimento de Sistemas da ',
                'I study Systems Analysis and Development at ',
              )}
              {profile.school}
              {say(
                ', passei por projetos de software, infraestrutura e automação. Entro no último ano em 2027 e busco minha primeira oportunidade na área.',
                '. I’ve worked on software, infrastructure and automation projects. I start my final year in 2027 and I’m looking for my first role in the field.',
              )}
            </p>
          </li>
        </ol>
      </div>
      <div className="sketches" data-reveal>
        <img alt="" src={illustration('goku', true)} loading="lazy" width="420" height="560" />
        <figure>
          <img
            alt={say('Desenho original da coruja Nocti.', 'Original drawing of Nocti the owl.')}
            src={illustration('nocti')}
            loading="lazy"
            width="744"
            height="992"
          />
          <figcaption>
            Nocti <span>/ AURA</span> <Spark />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
