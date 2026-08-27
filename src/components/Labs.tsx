import { labs } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Labs() {
  return (
    <section id="laboratori" className="border-y border-border bg-night/60 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="I Laboratori" meta="Dai 3 ai 70 anni" />
        <div className="grid gap-12 md:grid-cols-3">
          {labs.map((lab) => (
            <article key={lab.title} className="group">
              <div className="overflow-hidden rounded-sm ring-1 ring-border">
                <img
                  src={lab.src}
                  alt={lab.alt}
                  loading="lazy"
                  width={912}
                  height={1136}
                  className="aspect-4/5 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="font-display mt-7 text-2xl">{lab.title}</h3>
              <p className="eyebrow mt-2 text-gold">{lab.age}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{lab.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
