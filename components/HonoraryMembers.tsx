import { honoraryGallery, honoraryMembers, honoraryPhotos } from '../data/site.ts'
import JustifiedPhotos from './JustifiedPhotos.tsx'
import PhotoButton from './PhotoButton.tsx'
import SectionHeading from './SectionHeading.tsx'

export default function HonoraryMembers() {
  return (
    <section id='soci' className='border-b border-border px-6 py-24 sm:py-32'>
      <div className='mx-auto max-w-6xl'>
        <SectionHeading title='Soci Onorari' meta='Teatro Homecoming Lab' />
        <div className='grid gap-12 md:grid-cols-2'>
          {honoraryMembers.map((member, index) => (
            <article key={member.name}>
              <PhotoButton
                group={honoraryGallery}
                index={index}
                imgClassName='aspect-4/5 w-full object-cover'
              />
              <h3 className='font-display mt-7 text-2xl'>{member.name}</h3>
              <p className='eyebrow mt-2 text-gold'>{member.role}</p>
              <p className='mt-4 text-sm leading-relaxed text-muted-foreground'>{member.body}</p>
            </article>
          ))}
        </div>
        <JustifiedPhotos
          photos={honoraryPhotos}
          group={honoraryGallery}
          indexOffset={honoraryMembers.length}
          className='mt-12'
        />
      </div>
    </section>
  )
}
