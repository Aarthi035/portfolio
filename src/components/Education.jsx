import { LuGraduationCap } from 'react-icons/lu'
import { education } from '../data/education'
import { Section } from './Section'
import { Reveal } from './Reveal'

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education">
      <div className="grid gap-5 sm:grid-cols-2">
        {education.map((entry, index) => (
          <Reveal
            key={entry.id}
            delay={Math.min(index * 0.06, 0.2)}
            className="h-full rounded-xl border border-line bg-surface p-6 shadow-card transition-colors hover:border-accent/50"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
              <LuGraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-content">{entry.institution}</h3>
            <p className="mt-1 text-sm text-muted">{entry.program}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-mono text-xs text-accent">{entry.period}</p>
              {entry.detail && (
                <p className="font-mono text-xs text-muted">{entry.detail}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
