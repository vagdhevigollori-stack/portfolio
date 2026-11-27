import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import profile from './src/data/profile.js'

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function profileMetadata() {
  const title = escapeHtml(`${profile.name} | ${profile.headline}`)
  const description = escapeHtml(profile.metaDescription)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escapeHtml(profile.name)}" />`,
    '<meta name="twitter:card" content="summary" />',
  ].join('\n    ')

  return {
    name: 'portfolio-profile-metadata',
    transformIndexHtml(html) {
      const withoutPlaceholderTitle = html.replace(/<title>[\s\S]*?<\/title>/i, '')
      return withoutPlaceholderTitle.replace('</head>', `    ${tags}\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), profileMetadata()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
      },
    },
  },
})
