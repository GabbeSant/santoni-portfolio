import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useLocale } from '../i18n'
import { Brand, External, Icon, SectionTag, Spark } from './Graphics'

export function Mascot() {
  const [hello, setHello] = useState(false)
  const { say, t } = useLocale()
  return (
    <button
      type="button"
      className={'mascot' + (hello ? ' hello' : '')}
      aria-pressed={hello}
      aria-label={say('Cumprimentar o ouriço', 'Say hi to the hedgehog')}
      onClick={() => setHello((h) => !h)}
    >
      <Spark />
      <Spark />
      <img
        width="860"
        height="860"
        alt={say('Ouriço com espinhos de cristal. ', 'Crystal-spined hedgehog. ') + t('artNote')}
        loading="lazy"
        src="/artwork/characters/ourico-860.webp"
        srcSet="/artwork/characters/ourico-400.webp 400w, /artwork/characters/ourico-860.webp 860w"
        sizes="(max-width: 700px) 60vw, 32vw"
      />
      <span aria-live="polite">{hello ? say('Opa! ✦', 'Hi! ✦') : ''}</span>
    </button>
  )
}

export function Contact() {
  const { say, t } = useLocale()
  return (
    <footer id="contact">
      <div className="wrapper contact-band">
        <div>
          <SectionTag no="05">{t('contact')}</SectionTag>
          <h2 className="display">
            {say('Vamos', 'Let’s')}
            <br />
            <em>{say('conversar?', 'talk!')}</em>
          </h2>
          <p>
            {say(
              'Busco estágio em desenvolvimento de software, vagas júnior e projetos freelance. Pode me chamar no LinkedIn.',
              'I’m looking for software development internships, junior roles and freelance projects. Reach out on LinkedIn.',
            )}
          </p>
          <div className="actions">
            {profile.linkedin && (
              <External className="btn primary" href={profile.linkedin}>
                <Icon name="linkedin" />
                LinkedIn
                <Icon name="diagonal" size={18} />
              </External>
            )}
            <External className="btn outline" href={profile.github}>
              <Icon name="github" size={20} />
              GitHub
              <Icon name="diagonal" size={18} />
            </External>
            {profile.resume && (
              <External href={profile.resume} className="text-link">
                {t('resume')} <Icon name="diagonal" size={18} />
              </External>
            )}
          </div>
          {profile.email && <Email />}
        </div>
        <Mascot />
      </div>
      <div className="footer-line">
        <div className="wrapper">
          <Brand />
          <small>© 2026 {profile.fullName}</small>
          <a className="text-link" href="#content">
            {t('top')} <Icon name="up" size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}

function Email() {
  const { say } = useLocale()
  const [status, setStatus] = useState<'copied' | 'failed' | null>(null)
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(null), 4000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }
  return (
    <div className="email actions">
      <a className="text-link" href={'mailto:' + profile.email}>{profile.email}</a>
      <button className="text-link" onClick={copy}>
        <Icon name="copy" size={18} />{say('Copiar e-mail', 'Copy email')}
      </button>
      <span role="status">
        {status === 'copied' && say('E-mail copiado!', 'Email copied!')}
        {status === 'failed' && say('Selecione o endereço e copie manualmente.', 'Select the address and copy it manually.')}
      </span>
    </div>
  )
}
