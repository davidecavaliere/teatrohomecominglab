import { staff, staffLeads } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Staff() {
  return (
    <section id="staff" className="border-y border-border bg-night/60 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Organigramma & Staff" meta="Teatro Homecoming Lab" />
        <div className="grid gap-12 md:grid-cols-2">
          {staffLeads.map((lead) => (
            <article key={lead.name}>
              <div className="overflow-hidden rounded-sm ring-1 ring-border">
                <img
                  src={lead.src}
                  alt={lead.alt}
                  loading="lazy"
                  className="aspect-4/5 w-full object-cover"
                />
              </div>
              <h3 className="font-display mt-7 text-2xl">{lead.name}</h3>
              <p className="eyebrow mt-2 text-gold">{lead.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{lead.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {staff.map((person) => (
            <div
              key={person.name}
              className="rounded-sm border border-border p-6 transition-colors duration-500 hover:border-gold/60"
            >
              <h3 className="font-display text-xl">{person.name}</h3>
              <p className="eyebrow mt-2 text-gold">{person.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
