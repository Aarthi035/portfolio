import { HiOutlineBadgeCheck } from 'react-icons/hi'
import { certifications } from '../data/certifications'
import { Section } from './Section'
import { Reveal } from './Reveal'

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert, index) => (
          <Reveal
            key={cert.id}
            delay={Math.min(index * 0.05, 0.2)}
            className={`flex items-start gap-4 rounded-xl border bg-surface p-5 shadow-card transition-colors ${
              cert.accent ? 'border-accent/50' : 'border-line hover:border-accent/40'
            }`}
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${
                cert.accent ? 'bg-accent text-white' : 'bg-accent/10 text-accent'
              }`}
            >
              <HiOutlineBadgeCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-content">{cert.name}</h3>
              <p className="mt-0.5 font-mono text-xs text-muted">{cert.issuer}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
