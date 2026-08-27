import { hero } from '../data/site.ts'

export default function Hero() {
  return (
    <header className='relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 py-24'>
      <img
        src={hero.image}
        alt={hero.imageAlt}
        width={1920}
        height={1088}
        className='absolute inset-0 h-full w-full object-cover opacity-70'
      />
      <div className='stage-veil absolute inset-0' />
      <div className='animate-rise relative z-10 flex flex-col items-center text-center'>
        <img
          src={hero.logo}
          alt={hero.logoAlt}
          width={220}
          height={220}
          className='mb-8 w-44 sm:w-60'
        />
        <p className='eyebrow text-gold'>Partinico &nbsp;·&nbsp; Cinisi</p>
        <h1 className='font-display mt-6 max-w-3xl text-balance text-5xl leading-[1.05] sm:text-7xl'>
          Il palcoscenico
          <span className='text-gold italic'>è casa tua.</span>
        </h1>
        <p className='mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg'>
          Scuola di teatro e laboratorio permanente di ricerca espressiva. Accogliamo allievi dai 3
          ai 70 anni.
        </p>
        <a
          href='#laboratori'
          className='mt-10 inline-flex items-center rounded-full border border-gold/50 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-colors duration-500 hover:bg-gold hover:text-primary-foreground'
        >
          Scopri i laboratori
        </a>
      </div>
    </header>
  )
}
