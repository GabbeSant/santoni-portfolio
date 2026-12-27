import { useEffect, useState } from 'react'
import { remember } from '../i18n'

export function useMotion(path: string) {
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    sync()
    setPaused(document.documentElement.dataset.paused === 'true')

    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (
      reduced ||
      paused ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.dataset.paused === 'true'
    )
      return
    let disposed = false
    let stopScene: (() => void) | undefined
    let stopScroll: (() => void) | undefined
    const slots = [...document.querySelectorAll<HTMLElement>('.cube-slot')]
    const start = () => {
      if (slots.length) {
        import('../three/scene')
          .then(({ mountScene }) => {
            if (!disposed) stopScene = mountScene(slots)
          })
          .catch(() => {
            /* A alternativa em SVG já está visível. */
          })
      }
      if (document.querySelector('[data-reveal]')) {
        import('../animations/reveal')
          .then(({ reveal }) => {
            if (!disposed) stopScroll = reveal()
          })
          .catch(() => {
            /* Sem o módulo, os elementos continuam visíveis. */
          })
      }
    }
    // A primeira pintura usa o SVG. Qualquer forma de exploração ativa a cena.
    const intent = new AbortController()
    function explore() {
      intent.abort()
      start()
    }
    for (const event of ['pointermove', 'pointerdown', 'keydown', 'scroll']) {
      window.addEventListener(event, explore, { passive: true, signal: intent.signal })
    }
    if (window.scrollY > 0 || document.documentElement.dataset.paused === 'false') explore()
    return () => {
      disposed = true
      intent.abort()
      stopScroll?.()
      stopScene?.()
    }
  }, [path, reduced, paused])

  function onPause() {
    document.documentElement.dataset.paused = String(!paused)
    remember('paused', paused ? 'no' : 'yes')
    setPaused(!paused)
  }
  return { reduced, paused, onPause }
}
