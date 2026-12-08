import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// The displayed site name. "Hwarang" is the project's codename; whoever runs the site sets their own name
// with VITE_SITE_NAME / VITE_SITE_NAME_LOCALIZED (see .env.example). These defaults apply only when
// VITE_SITE_NAME is not set.
const DEFAULT_SITE_NAME = 'Hwarang'
const DEFAULT_SITE_NAME_LOCALIZED = 'ko=화랑;ko-Hanj=花廊;ja=花廊;zh=花廊;vi=Hoa Lang'

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // .env files and real environment variables (e.g. Docker build arguments).
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const customName = env.VITE_SITE_NAME?.trim()
  const siteName = customName || DEFAULT_SITE_NAME
  // A custom name never inherits the codename's translations.
  const siteNameLocalized = customName ? (env.VITE_SITE_NAME_LOCALIZED ?? '') : DEFAULT_SITE_NAME_LOCALIZED

  return {
    plugins: [
      react(),
      {
        // <title>%SITE_NAME%</title> in index.html, shown before the app has loaded.
        name: 'site-name-html',
        transformIndexHtml: (html) => html.replaceAll('%SITE_NAME%', escapeHtml(siteName)),
      },
    ],
    define: {
      __SITE_NAME__: JSON.stringify(siteName),
      __SITE_NAME_LOCALIZED__: JSON.stringify(siteNameLocalized),
    },
  }
})
