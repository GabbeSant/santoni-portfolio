import { Texture } from 'three'

// O mesmo sprite da grade alimenta uma única textura. Não há atlas de bitmaps
// no carregamento inicial nem outro contexto de desenho por tecnologia.
export function createEmblem() {
  const texture = new Texture<HTMLImageElement>()
  const abort = new AbortController()
  let sheet: Promise<Document> | undefined
  let requested: string | undefined
  const emblem = { value: null as Texture | null }

  async function update(id: string) {
    requested = id
    emblem.value = null
    sheet ??= fetch('/technology.svg', { signal: abort.signal })
      .then((r) => r.text())
      .then((svg) => new DOMParser().parseFromString(svg, 'image/svg+xml'))
    const symbol = (await sheet).getElementById(id)
    if (!symbol || id !== requested || abort.signal.aborted) return
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
      ${symbol.outerHTML}
      <use href="#${symbol.id}" x="24" y="24" width="80" height="80"/>
    </svg>`
    const image = new Image()
    image.src = 'data:image/svg+xml,' + encodeURIComponent(svg)
    await image.decode()
    // Um clique mais recente pode ter ocorrido durante a decodificação.
    if (requested !== id || abort.signal.aborted) return
    texture.image = image
    texture.needsUpdate = true
    emblem.value = texture
  }

  return { emblem, update, texture, cancel: () => abort.abort() }
}
