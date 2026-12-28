import { type Project } from '../data/projects'
import { visual } from '../data/art'
import { useLocale } from '../i18n'
import { Spark } from './Graphics'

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
