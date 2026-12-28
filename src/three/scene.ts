import {
  BoxGeometry,
  Group,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three'
import type { Category } from '../data/technologies'
import { fragmentShader, vertexShader } from './glass'
import { createEmblem } from './emblem'

// As cores estão no mesmo espaço das constantes RGB do shader.
const palettes: Record<Category, { tint: Vector3; gleam: Vector3; turn: number }> = {
  frontend: { tint: new Vector3(0.1, 0.22, 1), gleam: new Vector3(0.03, 0.94, 1), turn: -0.24 },
  backend: { tint: new Vector3(0.31, 0.01, 0.81), gleam: new Vector3(0.74, 0.38, 1), turn: 0.3 },
  data: { tint: new Vector3(0.11, 0.38, 0.9), gleam: new Vector3(0.62, 0.83, 1), turn: -0.46 },
  devops: { tint: new Vector3(0.86, 0.23, 0.18), gleam: new Vector3(1, 0.72, 0.14), turn: 0.48 },
  automation: { tint: new Vector3(0.07, 0.13, 0.64), gleam: new Vector3(0.09, 0.63, 1), turn: -0.1 },
  creative: { tint: new Vector3(0.57, 0.04, 0.91), gleam: new Vector3(1, 0.23, 0.7), turn: 0.18 },
}
type Probe = (event: 'mount' | 'frame' | 'dispose', info: WebGLRenderer['info'], now?: number) => void

export function mountScene(slots: HTMLElement[]) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const mobile = matchMedia('(max-width: 750px), (pointer: coarse)')
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  // scripts/webgl.mjs instala a função apenas durante a medição em loopback.
  const probe = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname)
    ? (window as Window & { __santoniGL?: Probe }).__santoniGL
    : undefined
  probe?.('mount', renderer.info)
  const scene = new Scene()
  const camera = new PerspectiveCamera(29, 1, 0.1, 20)
  camera.position.z = 4.1
  const cloud = new Group()
  scene.add(cloud)
  const box = new BoxGeometry()
  const time = { value: 0 }
  const stage = { value: 0 }
  const daylight = { value: 0 }
  const tint = { value: new Vector3() }
  const gleam = { value: new Vector3() }
  const focus = { value: 0 }
  const stamp = createEmblem()
  let palette = palettes.frontend
  let technology: string | undefined
  let turn = 0
  let selectedAt = -1
  function glass(inner: boolean, selected = false) {
    return new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        time,
        stage,
        daylight,
        tint,
        gleam,
        core: { value: Number(inner) },
        focus: selected ? focus : { value: 0 },
        emblem: stamp.emblem,
      },
    })
  }
  const shell = glass(false)
  const inside = glass(true)
  const face = glass(false, true)
  const whole = new Mesh(box, shell)
  const center = new Mesh(box, inside)
  center.scale.setScalar(0.55)
  center.renderOrder = -1
  cloud.add(whole, center)
  const blocks = Array.from({ length: 8 }, (_, i) => {
    const piece = new Mesh(box, i === 7 ? face : shell)
    cloud.add(piece)
    return piece
  })

  let current: HTMLElement | undefined
  let split = 0
  let frame = 0
  let last = 0
  let lost = false
  let disposed = false
  let mouseX = 0,
    mouseY = 0,
    x = 0,
    y = 0,
    scroll = 0
  const visible = new Set<HTMLElement>()

  function render(now: number) {
    if (!current || lost || document.hidden || disposed) return
    frame = requestAnimationFrame(render)
    const elapsed = now - last
    if (elapsed < (mobile.matches ? 31 : 15)) return
    last = now
    const dt = Math.min(elapsed / 1000, 0.05)
    time.value += dt
    const t = time.value
    const state = current.parentElement!.dataset
    const ease = 1 - Math.exp(-dt * 7)
    split += (Number(state.split === 'true') - split) * ease
    if (state.technology && technology !== state.technology) {
      technology = state.technology
      palette = palettes[state.category as Category] ?? palettes.frontend
      selectedAt = t
      void stamp.update(technology).catch(() => {
        // Mesmo sem o sprite, a disposição e a cor da seleção continuam ativas.
      })
    }
    const light = document.documentElement.dataset.theme === 'light'
    daylight.value += (Number(light) - daylight.value) * ease
    tint.value.lerp(palette.tint, ease)
    gleam.value.lerp(palette.gleam, ease)
    turn += (palette.turn - turn) * ease
    const pulse = Math.sin(Math.min(1, (t - selectedAt) / 0.42) * Math.PI)
    const orbit = split * stage.value
    focus.value = stamp.emblem.value ? Math.max(0, orbit * 3 - 2) : 0
    x += (mouseX - x) * dt * 4
    y += (mouseY - y) * dt * 4
    cloud.rotation.set(
      (0.53 + Math.sin(t * 0.55) * 0.11 + y * 0.25) * (1 - orbit),
      (-0.72 + Math.sin(t * 0.37) * 0.29 + x * 0.38 + scroll * 0.68 + split * 1.55) * (1 - orbit),
      (0.21 + Math.sin(t * 0.67) * 0.07) * (1 - orbit),
    )
    cloud.position.y = 0.043 * Math.sin(t * 1.55)
    cloud.scale.setScalar(1.06 - split * 0.22 + orbit * 0.16)
    const separate = split > 0.02
    whole.visible = center.visible = !separate
    const a = (0.25 + 0.19 * split) * (1 - orbit)
    const size = (0.5 - split * 0.04) * (1 - orbit)
    for (let i = 0; i < blocks.length; i++) {
      const piece = blocks[i]
      piece.visible = separate
      if (!separate) continue
      const rx = i & 1 ? a : -a
      const ry = i & 2 ? a : -a
      const rz = i & 4 ? a : -a
      const yaw = (1 - orbit) * split * 0.1 * Math.sin(i + t)
      const roll = (1 - orbit) * split * 0.07 * Math.sin(i - t)
      if (i === 7) {
        // A oitava peça aproxima a face com o símbolo da câmera.
        piece.scale.setScalar(size + orbit * 0.66)
        piece.position.set(rx, ry, rz + orbit * (0.27 + pulse * 0.19))
        piece.rotation.set(
          orbit * (0.29 + y * 0.08),
          yaw + orbit * (-0.35 + x * 0.1 + pulse * 0.31),
          roll + orbit * (0.15 + 0.045 * Math.sin(t)),
        )
      } else {
        const theta = (i / 7) * 2 * Math.PI + turn + 0.14 * t
        const depth = Math.sin(theta + turn * 2)
        piece.scale.setScalar(size + orbit * (0.207 + 0.027 * depth))
        piece.position.set(
          rx + orbit * 0.83 * Math.cos(theta),
          ry + orbit * 0.805 * Math.sin(theta),
          rz + orbit * (0.105 * depth - 0.1),
        )
        piece.rotation.set(
          orbit * 0.54,
          yaw + orbit * (0.7 + 0.35 * depth),
          roll + orbit * depth * 0.38,
        )
      }
    }
    renderer.render(scene, camera)
    if (!current.dataset.live) current.dataset.live = 'true'
    probe?.('frame', renderer.info, now)
  }

  function measure() {
    if (!current) return
    const rect = current.getBoundingClientRect()
    scroll = Math.min(1, Math.max(0, 0.35 - rect.top / innerHeight))
  }
  function resize() {
    if (!current) return
    const side = Math.max(1, current.clientWidth)
    const ratio = Math.min(devicePixelRatio, mobile.matches ? 1.35 : 1.8)
    if (canvas.width !== Math.floor(side * ratio) || renderer.getPixelRatio() !== ratio)
      renderer.setDrawingBufferSize(side, side, ratio)
    measure()
  }
  const sizing = new ResizeObserver(resize)
  function activate() {
    cancelAnimationFrame(frame)
    const next = document.hidden || lost || disposed ? undefined : [...visible][0]
    if (current !== next) {
      if (current) {
        delete current.dataset.live
        sizing.unobserve(current)
      }
      current = next
      if (current) {
        current.append(canvas)
        stage.value = Number(Boolean(current.parentElement?.dataset.category))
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
  function release() {
    box.dispose()
    stamp.texture.dispose()
    inside.dispose()
    shell.dispose()
    face.dispose()
  }
  function lose(e: Event) {
    e.preventDefault()
    lost = true
    activate()
    // O contexto restaurado registra seus próprios recursos no próximo render.
    // Desvincular o anterior agora evita excluir buffers antigos no contexto novo.
    release()
  }
  function restore() {
    lost = false
    activate()
  }
  canvas.addEventListener('webglcontextlost', lose)
  canvas.addEventListener('webglcontextrestored', restore)
  document.addEventListener('visibilitychange', activate)
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('scroll', measure, { passive: true })
  return () => {
    disposed = true
    cancelAnimationFrame(frame)
    observer.disconnect()
    sizing.disconnect()
    if (current) delete current.dataset.live
    canvas.removeEventListener('webglcontextlost', lose)
    canvas.removeEventListener('webglcontextrestored', restore)
    document.removeEventListener('visibilitychange', activate)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('scroll', measure)
    stamp.cancel()
    release()
    probe?.('dispose', renderer.info)
    renderer.dispose()
    if (!lost) renderer.forceContextLoss()
    canvas.remove()
  }
}
