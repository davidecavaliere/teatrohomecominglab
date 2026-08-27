import { useEffect, useState } from 'preact/hooks'
import { hero, navLinks } from '../data/site.ts'

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  // La barra è trasparente sull'hero e prende fondo appena si scorre.
  useEffect(() => {
    const onScroll = () => setScrolled(globalThis.scrollY > 40)
    onScroll()
    globalThis.addEventListener('scroll', onScroll, { passive: true })
    return () => globalThis.removeEventListener('scroll', onScroll)
  }, [])

  // Evidenzia la voce della sezione più in alto tra quelle visibili.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const linkClass = (id: string) =>
    `eyebrow transition-colors duration-300 hover:text-gold ${
      active === id ? 'text-gold' : 'text-muted-foreground'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        scrolled || menuOpen ? 'border-b border-border bg-background/85 backdrop-blur-md' : ''
      }`}
    >
      <div className='mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4'>
        <a href='#top' className='flex items-center gap-3' aria-label="Torna all'inizio">
          <img src={hero.logo} alt='' width={40} height={40} className='w-9' />
          <span className='font-display hidden text-sm tracking-wide sm:inline'>
            Teatro Homecoming Lab
          </span>
        </a>

        <nav aria-label='Sezioni del sito' className='hidden items-center gap-7 lg:flex'>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className={linkClass(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type='button'
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls='menu-mobile'
          aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
          className='flex h-10 w-10 items-center justify-center rounded-full border border-border text-gold transition-colors duration-300 hover:border-gold/60 lg:hidden'
        >
          <svg viewBox='0 0 20 20' width='18' height='18' aria-hidden='true' fill='none'>
            {menuOpen
              ? <path d='M5 5l10 10M15 5L5 15' stroke='currentColor' strokeWidth='1.5' />
              : <path d='M3 6h14M3 10h14M3 14h14' stroke='currentColor' strokeWidth='1.5' />}
          </svg>
        </button>
      </div>

      {menuOpen
        ? (
          <nav
            id='menu-mobile'
            aria-label='Sezioni del sito'
            className='flex flex-col gap-5 border-t border-border px-6 pb-8 pt-6 lg:hidden'
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === link.id ? 'true' : undefined}
                className={linkClass(link.id)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )
        : null}
    </header>
  )
}
