import { contacts, email } from '../data/site.ts'

export default function SiteFooter() {
  return (
    <footer id='contatti' className='border-t border-border px-6 py-24'>
      <div className='mx-auto max-w-4xl text-center'>
        <p className='eyebrow text-gold'>Informazioni e iscrizioni</p>
        <h2 className='font-display mt-6 text-4xl italic sm:text-5xl'>
          Pronto a entrare in scena?
        </h2>
        <p className='mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground'>
          Scrivici per conoscere orari, costi e date di inizio dei laboratori nelle sedi di
          Partinico e Cinisi.
        </p>
        <a
          href={`mailto:${email}`}
          className='mt-10 inline-block text-xl underline decoration-gold/40 underline-offset-8 transition-colors hover:text-gold sm:text-3xl'
        >
          {email}
        </a>
        <div className='mt-12 grid gap-6 sm:grid-cols-3'>
          {contacts.map((contact) => (
            <div key={contact.label} className='rounded-sm border border-border p-6'>
              <p className='eyebrow text-gold'>{contact.label}</p>
              {contact.phones.map((phone, index) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className={`${
                    index === 0 ? 'mt-3' : 'mt-1'
                  } block text-lg transition-colors hover:text-gold`}
                >
                  {phone}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className='mt-20 flex flex-col items-center gap-4 border-t border-border pt-8 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground sm:flex-row sm:justify-between'>
          <span>© {new Date().getFullYear()} Teatro Homecoming Lab</span>
          <span>Via Crispi 52, Partinico — Corso Umberto 202/A, Cinisi</span>
        </div>
      </div>
    </footer>
  )
}
