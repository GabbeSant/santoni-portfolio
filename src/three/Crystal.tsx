import { useState } from 'react'
import { useLocale } from '../i18n'
import { Spark } from '../components/Graphics'
import type { Category } from '../data/technologies'
import './crystal.css'

type CrystalProps = {
  pieces?: boolean
  category?: Category
  technology?: string
}

export function Crystal({ pieces = false, category, technology }: CrystalProps) {
  const [split, setSplit] = useState(pieces)
  const { t } = useLocale()
  const label = t(split ? 'joinCube' : 'breakCube')
  return (
    <button
      className="crystal"
      data-split={split}
      data-category={category}
      data-technology={technology}
      onClick={() => setSplit((s) => !s)}
      title={label}
      aria-label={label}
      type="button"
    >
      <span className="orbit" aria-hidden="true" />
      <span className="cube-slot" aria-hidden="true">
        <span className="flat-cube">
          {split ? Array.from({ length: 8 }, (_, i) => <i key={i} />) : <i />}
          {technology && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <use href={'/technology.svg#' + technology} />
            </svg>
          )}
        </span>
      </span>
      <Spark className="glint" />
      <Spark className="glint small" />
    </button>
  )
}
