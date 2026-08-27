import { musicEnsemble, musicPhotos } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Music() {
  return (
    <section id="musica" className="border-y border-border bg-night/60 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Laboratori Musicali" meta="Voce, strumenti, ensemble" compact />
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Accanto al teatro, la musica: canto, chitarra, basso, percussioni e direzione d'insieme. Un
          laboratorio corale dove ogni allievo trova il proprio suono e lo mette al servizio della
          scena.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {musicPhotos.map((photo) => (
            <div key={photo.src} className="overflow-hidden rounded-sm ring-1 ring-border">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-3/4 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>
          ))}
          <div className="overflow-hidden rounded-sm ring-1 ring-border md:col-span-3">
            <img
              src={musicEnsemble.src}
              alt={musicEnsemble.alt}
              loading="lazy"
              className="aspect-16/9 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
