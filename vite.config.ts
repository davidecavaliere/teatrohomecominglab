import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Dominio custom sulla radice: public/CNAME tiene teatrohomecominglab.it a ogni build.
  base: '/',
  plugins: [react(), tailwindcss()],
})
