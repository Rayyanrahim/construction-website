import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { errorPages } from './error-pages.js'
import { createContactHandler } from './server/contact.js'

// Makes the contact form work under `npm run dev`, using the mailbox settings in .env.
const contactForm = () => ({
  name: 'contact-form',
  configureServer(server) {
    server.middlewares.use('/api/contact', createContactHandler(loadEnv(server.config.mode, server.config.root, '')))
  },
})

export default defineConfig({
  plugins: [vue(), errorPages(), contactForm()],
  server: { watch: { ignored: ['**/.playwright-mcp/**', '**/brand-assets/**', '**/*.zip'] } },
})
