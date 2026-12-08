import { FaEnvelope, FaGithub, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { profile } from '../data/profile'
import { Section } from './Section'
import { Reveal } from './Reveal'

const contactItems = [
  { icon: FaEnvelope, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FaPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: FaMapMarkerAlt, label: 'Location', value: profile.location, href: null },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/Aarthi035',
    href: profile.github,
    external: true,
  },
]

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something together">
      <div className="max-w-2xl">
        <Reveal className="space-y-4">
          <p className="text-base leading-relaxed text-muted">
            I'm open to Software Engineer roles across backend, full-stack and cloud/DevOps. The
            fastest way to reach me is email.
          </p>
          <ul className="space-y-3">
            {contactItems.map((item) => {
              const Icon = item.icon
              const content = (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                      {item.label}
                    </span>
                    <span className="block truncate text-sm text-content">{item.value}</span>
                  </span>
                </>
              )
              return (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4">
                      {content}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
