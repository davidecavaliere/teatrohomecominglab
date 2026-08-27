# Teatro Homecoming Lab

Sito della scuola di teatro Teatro Homecoming Lab — sedi di Partinico (Via Crispi 52) e Cinisi
(Corso Umberto 202/A).

React 19 + TypeScript + Vite + Tailwind CSS v4.

## Sviluppo

```bash
npm install
npm run dev      # dev server
npm run build    # tsc -b && vite build -> dist/
npm run preview  # serve dist/
```

## Struttura

| Percorso           | Contenuto                                                              |
| ------------------ | ---------------------------------------------------------------------- |
| `src/App.tsx`      | composizione delle sezioni della pagina                                |
| `src/data/site.ts` | testi, staff, sedi, contatti e manifest delle foto                     |
| `src/components/`  | una sezione per file, più `SectionHeading` e `Gallery` condivisi       |
| `src/index.css`    | design token (oklch), classi `eyebrow` / `stage-veil` / `animate-rise` |
| `public/images/`   | fotografie degli spettacoli e dei laboratori                           |

`Gallery` è la sezione riutilizzabile per le gallerie fotografiche (COCO, The Greatest Showman,
Cavalleria Rusticana, Hook, Cinisi in Azione): riceve titolo, occhiello, testo introduttivo
opzionale e l'elenco delle foto, con le varianti di griglia passate via prop.
