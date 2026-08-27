import { pixelDiSeppiaPhotos } from '../data/site'
import SectionHeading from './SectionHeading'

export default function PixelDiSeppia() {
  return (
    <section id="produzioni" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading title="Produzioni Homecoming" meta="Pixel di Seppia — 2025" compact />
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Pixel di Seppia</strong> è un progetto teatrale
            prodotto dalla scuola Homecoming, fondata e diretta da Mimmo Stroppiana: una realtà
            artistica e formativa che nasce dal bisogno profondo di “tornare a casa”, uno spazio in
            cui i giovani possano esprimersi liberamente, trasformando fragilità ed esperienze
            personali in linguaggio scenico.
          </p>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            Lo spettacolo affronta temi urgenti come il disagio giovanile, il lutto, la solitudine e
            il cyberbullismo attraverso il linguaggio contemporaneo delle dirette social. Nella
            stagione 2025/26 il progetto è stato presentato presso il Liceo “Peppino Impastato” di
            Partinico e il Liceo “Benedetto Croce” di Palermo, coinvolgendo attivamente studenti e
            docenti in momenti di confronto autentico.
          </p>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            Il lavoro nasce dall’esigenza espressiva degli attori Lorenzo Cucchiara e Antonio
            Speciale, sviluppata in stretta collaborazione con Mimmo Stroppiana, all’interno della
            dimensione condivisa e familiare di Homecoming. <em>Pixel di Seppia</em> è un esempio di
            teatro contemporaneo capace di coniugare ricerca artistica, formazione e impegno civile.
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="grid gap-6">
            {pixelDiSeppiaPhotos.map((photo) => (
              <div key={photo.src} className="overflow-hidden rounded-sm ring-1 ring-border">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-3/2 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
