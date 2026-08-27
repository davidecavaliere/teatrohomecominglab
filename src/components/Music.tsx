import { musicGallery, musicPhotos } from '../data/site'
import PhotoButton from './PhotoButton'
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
          {musicPhotos.map((photo, index) => (
            <PhotoButton
              key={photo.src}
              group={musicGallery}
              index={index}
              imgClassName="aspect-3/4 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
          ))}
          <PhotoButton
            group={musicGallery}
            index={musicPhotos.length}
            className="md:col-span-3"
            imgClassName="aspect-16/9 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
        </div>
      </div>
    </section>
  )
}
