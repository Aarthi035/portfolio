import { about, profile } from '../data/profile'
import { assetUrl } from '../lib/assets'
import { Section } from './Section'
import { Reveal } from './Reveal'

export function About() {
  return (
    <Section id="about" eyebrow="About" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <Reveal className="space-y-5">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-muted sm:text-lg">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="photo-frame w-fit rounded-2xl p-[2px]">
            <img
              src={assetUrl(profile.photo)}
              alt={profile.photoAlt}
              width="180"
              height="180"
              loading="lazy"
              decoding="async"
              className="h-[160px] w-[160px] rounded-[14px] bg-surface object-cover sm:h-[180px] sm:w-[180px]"
              style={{ objectPosition: 'top center' }}
            />
          </div>

          <div className="rounded-xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Quick facts
            </h3>
            <dl className="mt-4 space-y-3">
              {about.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-sm text-content">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
