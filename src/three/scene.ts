import { BoxGeometry, Group, Mesh, PerspectiveCamera, Scene, ShaderMaterial, WebGLRenderer } from 'three'
import { fragmentShader, vertexShader } from './glass'

export function mountScene(slots: HTMLElement[]) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const mobile = matchMedia('(max-width: 750px), (pointer: coarse)').matches
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.35 : 1.8))
  const scene = new Scene()
  const camera = new PerspectiveCamera(29, 1, 0.1, 20)
  camera.position.z = 4.1
  const cloud = new Group()
  scene.add(cloud)
  const box = new BoxGeometry()
  const time = { value: 0 }
  const stage = { value: 0 }
  function glass(inner: boolean) {
    return new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: { time, stage, core: { value: Number(inner) } },
    })
  }
  const shell = glass(false)
  const inside = glass(true)
  const whole = new Mesh(box, shell)
  const center = new Mesh(box, inside)
  center.scale.setScalar(0.55)
  center.renderOrder = -1
  cloud.add(whole, center)
  const blocks = Array.from({ length: 8 }, () => {
    const piece = new Mesh(box, shell)
    cloud.add(piece)
    return piece
  })

  let current: HTMLElement | undefined
  let split = 0
  let frame = 0
  let last = 0
  let lost = false
  let mouseX = 0,
    mouseY = 0,
    x = 0,
    y = 0,
    scroll = 0
  const visible = new Set<HTMLElement>()

  function render(now: number) {
    if (!current || lost || document.hidden) return
    frame = requestAnimationFrame(render)
    const elapsed = now - last
    if (elapsed < (mobile ? 31 : 15)) return
    last = now
    const dt = Math.min(elapsed / 1000, 0.05)
    time.value += dt
    const t = time.value
    const open = current.parentElement?.dataset.split === 'true'
    split += ((open ? 1 : 0) - split) * (1 - Math.exp(-dt * 7))
    x += (mouseX - x) * dt * 4
    y += (mouseY - y) * dt * 4
    cloud.rotation.set(
      0.53 + Math.sin(t * 0.55) * 0.11 + y * 0.25,
      -0.72 + Math.sin(t * 0.37) * 0.29 + x * 0.38 + scroll * 0.68 + split * 1.55,
      0.21 + Math.sin(t * 0.67) * 0.07,
    )
    cloud.position.y = 0.043 * Math.sin(t * 1.55)
    cloud.scale.setScalar(1.06 - split * 0.22)
    const separate = split > 0.02
    whole.visible = center.visible = !separate
    for (const [i, piece] of blocks.entries()) {
      piece.visible = separate
      if (!separate) continue
      const a = 0.25 + 0.19 * split
      piece.scale.setScalar(0.5 - split * 0.04)
      piece.position.set(i & 1 ? a : -a, i & 2 ? a : -a, i & 4 ? a : -a)
      piece.rotation.set(0, split * 0.1 * Math.sin(i + t), split * 0.07 * Math.sin(i - t))
    }
    renderer.render(scene, camera)
    current.dataset.live = 'true'
  }

  function measure() {
    if (!current) return
    const rect = current.getBoundingClientRect()
    scroll = Math.min(1, Math.max(0, 0.35 - rect.top / innerHeight))
  }
  function resize() {
    if (current)
      renderer.setSize(Math.max(1, current.clientWidth), Math.max(1, current.clientWidth), false)
    measure()
  }
  const sizing = new ResizeObserver(resize)
  function activate() {
    cancelAnimationFrame(frame)
    const next = document.hidden || lost ? undefined : [...visible][0]
    if (current !== next) {
      if (current) {
        delete current.dataset.live
        sizing.unobserve(current)
      }
      current = next
      if (current) {
        current.append(canvas)
        stage.value = slots.indexOf(current)
        split = current.parentElement?.dataset.split === 'true' ? 1 : 0
        resize()
        sizing.observe(current)
      }
    }
    if (current) frame = requestAnimationFrame(render)
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target as HTMLElement)
      else visible.delete(target as HTMLElement)
    }
    activate()
  })
  slots.forEach((slot) => observer.observe(slot))
  function move(e: PointerEvent) {
    if (!current || e.pointerType === 'touch') return
    mouseX = (e.clientX / innerWidth) * 2 - 1
    mouseY = (e.clientY / innerHeight) * 2 - 1
  }
  function lose(e: Event) {
    e.preventDefault()
    lost = true
    activate()
  }
  function restore() {
    lost = false
    activate()
  }
  canvas.addEventListener('webglcontextlost', lose)
  canvas.addEventListener('webglcontextrestored', restore)
  document.addEventListener('visibilitychange', activate)
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('scroll', measure, { passive: true })
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    sizing.disconnect()
    if (current) delete current.dataset.live
    canvas.removeEventListener('webglcontextlost', lose)
    canvas.removeEventListener('webglcontextrestored', restore)
    document.removeEventListener('visibilitychange', activate)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('scroll', measure)
    box.dispose()
    inside.dispose()
    shell.dispose()
    renderer.dispose()
    canvas.remove()
  }
}
