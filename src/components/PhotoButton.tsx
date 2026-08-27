import type { Photo } from '../data/site'
import { useLightbox } from './Lightbox'

type Props = {
  group: Photo[]
  index: number
  /** Classi extra sul bottone-contenitore. */
  className?: string
  /**
   * Classi dell'immagine. Senza `aspect-*` la foto tiene le sue proporzioni
   * naturali e non viene ritagliata: è così nelle gallerie a masonry.
   */
  imgClassName?: string
  width?: number
  height?: number
}

/** Immagine cliccabile: apre il lightbox sul gruppo di cui fa parte. */
export default function PhotoButton({
  group,
  index,
  className = '',
  imgClassName = 'h-auto w-full',
  width,
  height,
}: Props) {
  const open = useLightbox()
  const photo = group[index]

  return (
    <button
      type="button"
      onClick={() => open(group, index)}
      aria-label={`Ingrandisci: ${photo.alt}`}
      className={`block w-full cursor-zoom-in overflow-hidden rounded-sm ring-1 ring-border transition-shadow duration-500 hover:ring-gold/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        width={width}
        height={height}
        className={`${imgClassName}${photo.focus ? ` ${photo.focus}` : ''}`}
      />
    </button>
  )
}
