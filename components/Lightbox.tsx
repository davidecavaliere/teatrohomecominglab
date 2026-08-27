import { createContext } from 'preact'
import { useCallback, useContext, useEffect, useRef, useState } from 'preact/hooks'
import type { ComponentChildren } from 'preact'
import type { Photo } from '../data/site.ts'

type OpenLightbox = (group: Photo[], index: number) => void

const LightboxContext = createContext<OpenLightbox>(() => {})

/** Apre il lightbox su una foto, passando il gruppo su cui scorrere con le frecce. */
export function useLightbox() {
  return useContext(LightboxContext)
}

type Viewing = { group: Photo[]; index: number }

export function LightboxProvider({ children }: { children: ComponentChildren }) {
  const [viewing, setViewing] = useState<Viewing | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const open = useCallback<OpenLightbox>((group, index) => setViewing({ group, index }), [])
  const close = useCallback(() => setViewing(null), [])

  const step = useCallback((delta: number) => {
    setViewing((current) => {
      if (!current) return current
      const { length } = current.group
      return { ...current, index: (current.index + delta + length) % length }
    })
  }, [])

  // `showModal` porta con sé focus trap, Escape e ::backdrop nativi.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (viewing && !dialog.open) dialog.showModal()
    if (!viewing && dialog.open) dialog.close()
  }, [viewing])

  useEffect(() => {
    if (!viewing) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [viewing, step])

  const onSurfaceClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) close()
  }

  const photo = viewing ? viewing.group[viewing.index] : null
  const hasSiblings = (viewing?.group.length ?? 0) > 1

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={close}
        aria-label='Galleria fotografica'
        className='lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-foreground'
      >
        {photo && viewing
          ? (
            <div
              onClick={onSurfaceClick}
              className='relative flex h-full w-full cursor-zoom-out flex-col items-center justify-center gap-6 px-4 py-16 sm:px-16'
            >
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className='animate-rise max-h-[76vh] w-auto max-w-full cursor-default rounded-sm object-contain shadow-stage ring-1 ring-border'
              />

              <figcaption className='max-w-2xl cursor-default text-center text-sm leading-relaxed text-muted-foreground'>
                {photo.alt}
              </figcaption>

              <button
                type='button'
                onClick={close}
                aria-label='Chiudi'
                className='lightbox-control absolute right-4 top-4'
              >
                <span aria-hidden='true'>✕</span>
              </button>

              {hasSiblings
                ? (
                  <>
                    <button
                      type='button'
                      onClick={() => step(-1)}
                      aria-label='Foto precedente'
                      className='lightbox-control absolute left-2 top-1/2 -translate-y-1/2 sm:left-6'
                    >
                      <span aria-hidden='true'>‹</span>
                    </button>
                    <button
                      type='button'
                      onClick={() => step(1)}
                      aria-label='Foto successiva'
                      className='lightbox-control absolute right-2 top-1/2 -translate-y-1/2 sm:right-6'
                    >
                      <span aria-hidden='true'>›</span>
                    </button>
                    <p className='eyebrow absolute bottom-6 cursor-default text-muted-foreground'>
                      {viewing.index + 1} / {viewing.group.length}
                    </p>
                  </>
                )
                : null}
            </div>
          )
          : null}
      </dialog>
    </LightboxContext.Provider>
  )
}
