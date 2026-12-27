import { useState } from 'react'
import { useLocale } from '../i18n'
import { Spark } from '../components/Graphics'

export function Crystal({ pieces = false }: { pieces?: boolean }) {
  const [split, setSplit] = useState(pieces)
  const { t } = useLocale()
  const label = t(split ? 'joinCube' : 'breakCube')
  return (
    <button
      className="crystal"
      data-split={split}
      onClick={() => setSplit((s) => !s)}
      title={label}
      aria-label={label}
      type="button"
    >
      <span className="orbit" aria-hidden="true" />
      <span className="cube-slot" aria-hidden="true">
        <span className="flat-cube">
          {split ? Array.from({ length: 8 }, (_, i) => <i key={i} />) : <i />}
        </span>
      </span>
      <Spark className="glint" />
      <Spark className="glint small" />
    </button>
  )
}
