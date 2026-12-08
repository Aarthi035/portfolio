import { experience } from '../data/experience'
import { Section } from './Section'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative ml-1 border-l border-line">
        {experience.map((entry, index) => (
          <li key={entry.id} className={`relative pl-8 ${index === experience.length - 1 ? '' : 'pb-10'}`}>
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-bg bg-accent"
            />
            <Reveal delay={Math.min(index * 0.06, 0.2)}>
              <div className="rounded-xl border border-line bg-surface p-5 shadow-card transition-colors hover:border-accent/50">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-base font-semibold text-content">
                    {entry.role} <span className="text-muted">·</span> {entry.company}
                  </h3>
                  <p className="font-mono text-xs text-accent">{entry.period}</p>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {entry.points.map((point, i) => (
                    <li key={i} className="text-sm leading-relaxed text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
