import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'

const resume = new URL('./public/curriculo.pdf', import.meta.url)
const hasResume = existsSync(resume) && readFileSync(resume).subarray(0, 5).toString() === '%PDF-'

// Só o servidor local pode oferecer os estudos com permissões pendentes.
const localStudies = ['david', 'eren', 'okarun', 'draculaura', 'gon'].every((name) =>
  ['', '-420'].every((size) =>
    existsSync(new URL('./references/novas imagens/10-minutes-' + name + size + '.webp', import.meta.url)),
  ),
)

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  define: {
    'import.meta.env.HAS_RESUME': JSON.stringify(hasResume),
    'import.meta.env.LOCAL_STUDIES': JSON.stringify(command === 'serve' && !isPreview && localStudies),
  },
  build: {
    target: 'baseline-widely-available',
    // O renderizador WebGL é carregado somente quando a cena está visível.
    chunkSizeWarningLimit: 560,
  },
}))
