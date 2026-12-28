import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'

const resume = new URL('./public/curriculo.pdf', import.meta.url)
const hasResume = existsSync(resume) && readFileSync(resume).subarray(0, 5).toString() === '%PDF-'

export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.HAS_RESUME': JSON.stringify(hasResume) },
  build: {
    target: 'baseline-widely-available',
    // O renderizador WebGL é carregado somente quando a cena está visível.
    chunkSizeWarningLimit: 560,
  },
})
