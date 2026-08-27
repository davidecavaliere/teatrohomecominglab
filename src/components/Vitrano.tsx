import { vitranoPhotos } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Vitrano() {
  return (
    <section id="vitrano" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        title="Annandrea Vitrano"
        meta="Un'amica speciale dell'Homecoming Lab"
        compact
      />
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-sm ring-1 ring-border">
            <img
              src={vitranoPhotos.portrait.src}
              alt={vitranoPhotos.portrait.alt}
              loading="lazy"
              className="aspect-3/4 w-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Attrice, autrice e volto della comicità siciliana, Annandrea Vitrano è di casa
            all'Homecoming Lab. Ogni suo passaggio in sala prove diventa un incontro: racconti di
            mestiere, esercizi condivisi e tanta ironia, per allievi grandi e piccoli.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {vitranoPhotos.side.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-3/4 w-full rounded-sm object-cover ring-1 ring-border"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
