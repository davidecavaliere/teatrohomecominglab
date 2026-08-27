import { honoraryGallery, honoraryMembers, honoraryPhotos } from '../data/site'
import PhotoButton from './PhotoButton'
import SectionHeading from './SectionHeading'

export default function HonoraryMembers() {
  return (
    <section id="soci" className="border-b border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Soci Onorari" meta="Teatro Homecoming Lab" />
        <div className="grid gap-12 md:grid-cols-2">
          {honoraryMembers.map((member, index) => (
            <article key={member.name}>
              <PhotoButton
                group={honoraryGallery}
                index={index}
                imgClassName="aspect-4/5 w-full object-cover"
              />
              <h3 className="font-display mt-7 text-2xl">{member.name}</h3>
              <p className="eyebrow mt-2 text-gold">{member.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {honoraryPhotos.map((photo, index) => (
            <PhotoButton
              key={photo.src}
              group={honoraryGallery}
              index={honoraryMembers.length + index}
              imgClassName="aspect-3/2 w-full object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
