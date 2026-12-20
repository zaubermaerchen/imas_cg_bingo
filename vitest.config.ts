import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import viteConfig from './vite.config.ts'

export default defineConfig((configEnv) =>
  mergeConfig(
    viteConfig(configEnv),
    defineConfig({
      optimizeDeps: {
        include: ['element-plus', 'pinia', 'vue-draggable-plus', 'vue-final-modal'],
      },
      test: {
        exclude: [...configDefaults.exclude, 'e2e/**'],
        root: fileURLToPath(new URL('./', import.meta.url)),
        browser: {
          enabled: true,
          provider: playwright(),
          // https://vitest.dev/guide/browser/playwright
          instances: [{ browser: 'chromium' }],
          headless: true,
        },
      },
    }),
  ),
)
