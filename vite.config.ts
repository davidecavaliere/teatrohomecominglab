import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Il sito è pubblicato come project page su davidecavaliere.github.io/teatrohomecominglab/
  base: '/teatrohomecominglab/',
  plugins: [react(), tailwindcss()],
})
