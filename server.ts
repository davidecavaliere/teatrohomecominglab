// Entrypoint per Deno Deploy: serve il build statico di Vite da dist/.
// In locale: `npm run build && deno run -A server.ts`.
import { serveDir } from 'jsr:@std/http@1/file-server'

const ROOT = 'dist'

Deno.serve(async (request) => {
  const response = await serveDir(request, { fsRoot: ROOT, quiet: true })

  // Il sito è una pagina sola: qualunque percorso sconosciuto torna
  // all'index invece di mostrare il 404 del file server.
  if (response.status === 404) {
    const page = await Deno.readFile(`${ROOT}/index.html`)
    return new Response(page, {
      status: 200,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    })
  }

  return response
})
