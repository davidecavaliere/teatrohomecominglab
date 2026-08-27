import type { Photo } from '../data/site'
import PhotoButton from './PhotoButton'
import SectionHeading from './SectionHeading'

type Props = {
  id: string
  title: string
  meta?: string
  intro?: string
  photos: Photo[]
  /** Grid classes for the photo grid, mirroring the per-section layouts. */
  gridClass?: string
  borderTop?: boolean
  aspectClass?: string
}

export default function Gallery({
  id,
  title,
  meta,
  intro,
  photos,
  gridClass = 'sm:grid-cols-2 lg:grid-cols-3',
  borderTop = false,
  aspectClass = 'aspect-3/2',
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
      <div className={`${intro ? 'mt-12 ' : ''}grid gap-6 ${gridClass}`}>
        {photos.map((photo, index) => (
          <PhotoButton
            key={photo.src}
            group={photos}
            index={index}
            className={photo.spanClass}
            imgClassName={`${aspectClass} w-full object-cover transition-transform duration-700 hover:scale-[1.04]`}
          />
        ))}
      </div>
    </section>
  )
}
