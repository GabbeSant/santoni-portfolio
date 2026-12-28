import { profile } from '../data/profile'
import { useLocale } from '../i18n'
import { Mark, SectionTag, Spark } from './Graphics'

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
                'Entrei no SESI no quinto ano. Conquistei uma bolsa para o ensino médio. No curso técnico de Desenvolvimento de Sistemas, desenhei a Nocti e desenvolvi o AURA com minha equipe.',
                'I joined SESI in fifth grade and earned a high school scholarship. During my technical course in Systems Development, I designed Nocti and worked with my team to build AURA.',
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
      <div className="portrait" data-reveal>
        <figure>
          <img src="/artwork/characters/gabriel-sesi-graduation.webp" width="960" height="1200" loading="lazy"
            alt={say('Gabriel sorrindo, de beca, com o diploma do SESI.', 'Gabriel smiling in a graduation gown, holding his SESI diploma.')} />
          <figcaption>SESI <span>/ {say('Ensino médio', 'High school')}</span> <Spark /></figcaption>
        </figure>
      </div>
    </section>
  )
}
