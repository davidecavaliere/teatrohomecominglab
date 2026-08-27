import { honoraryMembers, honoraryPhotos } from '../data/site'
import SectionHeading from './SectionHeading'

export default function HonoraryMembers() {
  return (
    <section id="soci" className="border-b border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Soci Onorari" meta="Teatro Homecoming Lab" />
        <div className="grid gap-12 md:grid-cols-2">
          {honoraryMembers.map((member) => (
            <article key={member.name}>
              <div className="overflow-hidden rounded-sm ring-1 ring-border">
                <img
                  src={member.src}
                  alt={member.alt}
                  loading="lazy"
                  className="aspect-4/5 w-full object-cover"
                />
              </div>
              <h3 className="font-display mt-7 text-2xl">{member.name}</h3>
              <p className="eyebrow mt-2 text-gold">{member.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {honoraryPhotos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-3/2 w-full rounded-sm object-cover ring-1 ring-border"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
