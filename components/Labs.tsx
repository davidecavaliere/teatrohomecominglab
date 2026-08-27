import { labPhotos, labs } from '../data/site.ts'
import PhotoButton from './PhotoButton.tsx'
import SectionHeading from './SectionHeading.tsx'

export default function Labs() {
  return (
    <section id='laboratori' className='border-y border-border bg-night/60 px-6 py-24'>
      <div className='mx-auto max-w-6xl'>
        <SectionHeading title='I Laboratori' meta='Dai 3 ai 70 anni' />
        <div className='grid gap-12 md:grid-cols-3'>
          {labs.map((lab, index) => (
            <article key={lab.title} className='group'>
              <PhotoButton
                group={labPhotos}
                index={index}
                width={912}
                height={1136}
                imgClassName='aspect-4/5 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]'
              />
              <h3 className='font-display mt-7 text-2xl'>{lab.title}</h3>
              <p className='eyebrow mt-2 text-gold'>{lab.age}</p>
              <p className='mt-4 text-sm leading-relaxed text-muted-foreground'>{lab.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
