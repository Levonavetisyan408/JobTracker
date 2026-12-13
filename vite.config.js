import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import express from 'express'
import { createApi } from './server/api.js'

// Run the API on the same port as Vite during development and preview.
function attachApi(server) {
  const app = express()
  app.use(createApi())
  server.middlewares.use('/api/jobs', app)
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'jobs-api', configureServer: attachApi, configurePreviewServer: attachApi },
  ],
})
