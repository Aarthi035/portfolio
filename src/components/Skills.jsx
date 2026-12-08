import {
  LuCloud,
  LuCode,
  LuCpu,
  LuDatabase,
  LuServer,
  LuShieldCheck,
  LuSparkles,
  LuWrench,
} from 'react-icons/lu'
import { skillGroups } from '../data/skills'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { Tag } from './Tag'

const icons = {
  code: LuCode,
  server: LuServer,
  cloud: LuCloud,
  shield: LuShieldCheck,
  database: LuDatabase,
  cpu: LuCpu,
  sparkles: LuSparkles,
  wrench: LuWrench,
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technical toolkit">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon] ?? LuCode
          return (
            <Reveal
              key={group.id}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full rounded-xl border border-line bg-surface p-5 shadow-card transition-colors hover:border-accent/50"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold text-content">{group.title}</h3>
                {group.subtitle && (
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted">
                    {group.subtitle}
                  </span>
                )}
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
