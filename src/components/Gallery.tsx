import type { Photo } from '../data/site'
import PhotoButton from './PhotoButton'
import SectionHeading from './SectionHeading'

type Props = {
  id: string
  title: string
  meta?: string
  intro?: string
  photos: Photo[]
  /** Numero di colonne del masonry per breakpoint. */
  columnsClass?: string
  borderTop?: boolean
}

/**
 * Galleria a masonry (CSS multi-column): ogni foto conserva le sue
 * proporzioni, così i verticali scattati col telefono non vengono tagliati
 * per stare in una griglia orizzontale.
 */
export default function Gallery({
  id,
  title,
  meta,
  intro,
  photos,
  columnsClass = 'sm:columns-2 lg:columns-3',
  borderTop = false,
}: Props) {
  return (
    <section
      id={id}
      className={`${borderTop ? 'border-t border-border ' : ''}mx-auto max-w-6xl px-6 py-24 sm:py-32`}
    >
      <SectionHeading title={title} meta={meta} compact />
      {intro ? (
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{intro}</p>
      ) : null}
      <div className={`${intro ? 'mt-12 ' : ''}columns-1 gap-6 ${columnsClass}`}>
        {photos.map((photo, index) => (
          <PhotoButton
            key={photo.src}
            group={photos}
            index={index}
            className="mb-6 break-inside-avoid"
            imgClassName="h-auto w-full transition-transform duration-700 hover:scale-[1.04]"
          />
        ))}
      </div>
    </section>
  )
}
