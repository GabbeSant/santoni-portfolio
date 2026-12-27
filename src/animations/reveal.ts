import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function reveal() {
  const context = gsap.context(() => {
    for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      if (el.getBoundingClientRect().top < innerHeight) continue
      gsap.from(el, {
        y: 30,
        duration: 0.56,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 98%', once: true },
      })
    }
  })
  return () => context.revert()
}
