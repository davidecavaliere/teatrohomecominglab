import { venues } from '../data/site.ts'

export default function Venues() {
  return (
    <section id='sedi' className='mx-auto max-w-6xl px-6 py-24 sm:py-32'>
      <h2 className='font-display mb-16 text-4xl'>Le nostre sedi</h2>
      <div className='grid gap-12 md:grid-cols-2'>
        {venues.map((venue) => (
          <div
            key={venue.city}
            className='rounded-sm border border-border p-8 transition-colors duration-500 hover:border-gold/60'
          >
            <p className='eyebrow text-gold'>{venue.label}</p>
            <h3 className='font-display mt-5 text-4xl'>{venue.city}</h3>
            <p className='mt-3 text-muted-foreground'>{venue.address}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
