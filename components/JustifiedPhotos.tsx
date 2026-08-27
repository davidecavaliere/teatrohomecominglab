import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import type { Photo } from '../data/site.ts'
import { photoSizes } from '../data/photo-sizes.ts'
import PhotoButton from './PhotoButton.tsx'

/** Corrisponde a gap-6 (1.5rem). */
const GAP = 24

/** Sotto questa larghezza una foto per riga: affiancarle le farebbe minuscole. */
const STACK_BELOW = 640

type Placed = { photo: Photo; index: number }
type Row = { items: Placed[]; height: number; fill: boolean }

function ratioOf(photo: Photo) {
  const name = photo.src.slice(photo.src.lastIndexOf('/') + 1)
  const size = photoSizes[name]
  // Senza dimensioni note ripiega su 3/2, il taglio più comune del set.
  return size ? size.width / size.height : 1.5
}

/** Altezza comune che una riga deve avere per riempire la larghezza. */
function rowHeight(ratios: number[], width: number) {
  const ratioSum = ratios.reduce((sum, ratio) => sum + ratio, 0)
  return (width - GAP * (ratios.length - 1)) / ratioSum
}

/**
 * Sceglie i tagli delle righe minimizzando lo scarto quadratico dall'altezza
 * desiderata su *tutte* le righe (programmazione dinamica).
 *
 * Un riempimento greedy chiude la riga appena scende sotto il target e finisce
 * per lasciare in fondo una riga spaiata con metà larghezza vuota: è il difetto
 * che si vedeva su Cavalleria Rusticana. Guardando invece il costo complessivo,
 * la partizione preferisce 2+2 o 3 foto in fila secondo quale riempie meglio.
 */
function buildRows(photos: Photo[], width: number, target: number): Row[] {
  const placed: Placed[] = photos.map((photo, index) => ({ photo, index }))

  if (width < STACK_BELOW) {
    return placed.map((item) => ({
      items: [item],
      height: width / ratioOf(item.photo),
      fill: true,
    }))
  }

  const ratios = placed.map((item) => ratioOf(item.photo))
  const count = placed.length

  // best[i] = costo minimo per disporre le foto da i alla fine.
  const best = new Array<number>(count + 1).fill(Number.POSITIVE_INFINITY)
  const breakAt = new Array<number>(count + 1).fill(count)
  best[count] = 0

  for (let i = count - 1; i >= 0; i--) {
    for (let j = i + 1; j <= count; j++) {
      const height = rowHeight(ratios.slice(i, j), width)
      const deviation = (height - target) ** 2
      const total = deviation + best[j]
      if (total < best[i]) {
        best[i] = total
        breakAt[i] = j
      }
      // Righe più lunghe di così sono solo più basse: inutile continuare.
      if (height < target / 2) break
    }
  }

  const maxHeight = target * 2.2
  const rows: Row[] = []
  for (let i = 0; i < count; i = breakAt[i]) {
    const items = placed.slice(i, breakAt[i])
    const height = rowHeight(items.map((item) => ratioOf(item.photo)), width)
    // Valvola di sicurezza: una riga assurdamente alta (tipicamente una foto
    // verticale sola) resta al target con larghezze fisse, senza ritaglio.
    rows.push(
      height > maxHeight ? { items, height: target, fill: false } : { items, height, fill: true },
    )
  }

  return rows
}

type Props = {
  photos: Photo[]
  /** Gruppo del lightbox, se più ampio delle foto disposte qui. */
  group?: Photo[]
  /** Scostamento degli indici dentro `group`. */
  indexOffset?: number
  /** Altezza di riga desiderata: le righe la sfiorano da sopra o da sotto. */
  targetHeight?: number
  className?: string
}

export default function JustifiedPhotos({
  photos,
  group = photos,
  indexOffset = 0,
  targetHeight = 340,
  className = '',
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  // useLayoutEffect misura prima del paint: nessun frame vuoto e nessuna
  // crescita di pagina dopo lo scroll a un'ancora.
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    setWidth(container.getBoundingClientRect().width)

    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const rows = width > 0 ? buildRows(photos, width, targetHeight) : []

  return (
    <div ref={containerRef} className={`flex flex-col gap-6 ${className}`}>
      {rows.map((row) => (
        <div
          key={row.items.map((item) => item.index).join('-')}
          className='flex justify-center gap-6'
          style={{ height: row.height }}
        >
          {row.items.map(({ photo, index }) => (
            <PhotoButton
              key={photo.src}
              group={group}
              index={indexOffset + index}
              className='h-full'
              // Le righe piene crescono in proporzione, così il bordo destro
              // cade esatto; quelle clampate usano larghezze fisse.
              //
              // I fattori sono scalati perché la loro somma superi 1: con
              // flex-grow totale sotto 1 il browser distribuisce solo quella
              // frazione dello spazio libero, e una riga con una sola foto
              // verticale (ratio 0.75) restava larga il 75% del contenitore.
              style={row.fill
                ? { flexGrow: ratioOf(photo) * 100, flexBasis: 0 }
                : { width: row.height * ratioOf(photo), flexShrink: 0 }}
              imgClassName='h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]'
            />
          ))}
        </div>
      ))}
    </div>
  )
}
