import type { JSX } from 'preact'
import type { Photo } from '../data/site.ts'
import { useLightbox } from './Lightbox.tsx'

type Props = {
  group: Photo[]
  index: number
  /** Classi extra sul bottone-contenitore. */
  className?: string
  /** Dimensioni calcolate dal layout giustificato. */
  style?: JSX.CSSProperties
  /**
   * Classi dell'immagine. Senza `aspect-*` la foto tiene le sue proporzioni
   * naturali; nelle righe giustificate riempie il contenitore, che è già
   * stato dimensionato sulle proporzioni reali (quindi non ritaglia).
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
  style,
  imgClassName = 'h-auto w-full',
  width,
  height,
}: Props) {
  const open = useLightbox()
  const photo = group[index]

  return (
    <button
      type='button'
      onClick={() => open(group, index)}
      aria-label={`Ingrandisci: ${photo.alt}`}
      style={style}
      className={`block w-full cursor-zoom-in overflow-hidden rounded-sm ring-1 ring-border transition-shadow duration-500 hover:ring-gold/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading='lazy'
        width={width}
        height={height}
        className={`${imgClassName}${photo.focus ? ` ${photo.focus}` : ''}`}
      />
    </button>
  )
}
