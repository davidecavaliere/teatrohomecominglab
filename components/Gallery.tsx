import type { Photo } from '../data/site.ts'
import JustifiedPhotos from './JustifiedPhotos.tsx'
import SectionHeading from './SectionHeading.tsx'

type Props = {
  id: string
  title: string
  meta?: string
  intro?: string
  photos: Photo[]
  /** Altezza di riga desiderata, per dare respiro diverso alle sezioni. */
  targetHeight?: number
  borderTop?: boolean
}

/**
 * Galleria a righe giustificate: le foto di una riga condividono l'altezza e
 * le larghezze seguono le proporzioni reali, così i verticali non vengono
 * tagliati e la riga arriva a filo del contenitore.
 */
export default function Gallery({
  id,
  title,
  meta,
  intro,
  photos,
  targetHeight,
  borderTop = false,
}: Props) {
  return (
    <section
      id={id}
      className={`${
        borderTop ? 'border-t border-border ' : ''
      }mx-auto max-w-6xl px-6 py-24 sm:py-32`}
    >
      <SectionHeading title={title} meta={meta} compact />
      {intro
        ? <p className='max-w-2xl text-pretty leading-relaxed text-muted-foreground'>{intro}</p>
        : null}
      <JustifiedPhotos
        photos={photos}
        targetHeight={targetHeight}
        className={intro ? 'mt-12' : ''}
      />
    </section>
  )
}
