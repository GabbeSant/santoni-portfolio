import { defineConfig } from '@playwright/test'

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173'
export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  workers: 2,
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL || 'chrome',
    locale: 'pt-BR',
    viewport: { width: 1366, height: 768 },
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --strictPort',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
})
