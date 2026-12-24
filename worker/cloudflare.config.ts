import { API_PATH, SITE_PATH, SUPPORTED_LOCALES } from '../shared/site.ts'
import { bindings, defineConfig, triggers } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'python-cheatsheet',
    compatibilityDate: '2025-01-21',
    entrypoint: './index.ts',
    assets: {
      basePath: SITE_PATH,
      notFoundHandling: '404-page',
      runWorkerFirst: [
        SITE_PATH, API_PATH, `${API_PATH}/*`,
        ...SUPPORTED_LOCALES.flatMap(lang => {
          const base = lang === 'en' ? SITE_PATH : `${SITE_PATH}/${lang}`
          return [`${base}/cheatsheet/setup-py*`, `${base}/blog*`]
        }),
        `${SITE_PATH}/en/blog*`,
      ],
    },
    triggers: [
      triggers.fetch({ pattern: `labex.io${SITE_PATH}/*`, zone: 'labex.io' }),
      triggers.fetch({ pattern: `labex.io${SITE_PATH}`, zone: 'labex.io' }),
    ],
    env: {
      ASSETS: bindings.assets(),
      PYTHONCHEATSHEET_QUIZ_KV: bindings.kv({
        id: '660dcb67f4fa4ddf8704a733c239b374',
      }),
    },
    observability: {
      enabled: false,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
        invocationLogs: true,
      },
      traces: {
        enabled: false,
        persist: true,
        headSamplingRate: 1,
      },
    },
  },
})
