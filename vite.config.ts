import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'baseline-widely-available',
    // O renderizador WebGL é carregado somente quando a cena está visível.
    chunkSizeWarningLimit: 560,
  },
})
