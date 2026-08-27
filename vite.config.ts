import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Percorsi relativi: funzionano sia su davidecavaliere.github.io/teatrohomecominglab/
  // sia sulla radice di teatrohomecominglab.it, senza cambiare base al passaggio.
  // Attenzione: reggono perché il sito è una pagina sola con ancore #; con rotte
  // annidate vere andrebbe fissato il base del dominio.
  base: './',
  plugins: [react(), tailwindcss()],
})
