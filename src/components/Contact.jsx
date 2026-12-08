import { useState } from 'react'
import { FaEnvelope, FaGithub, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { HiOutlinePaperAirplane } from 'react-icons/hi'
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
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    try {
      // FormSubmit relays the message to profile.email with no backend required.
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio enquiry from ${form.name || 'a visitor'}`,
        }),
      })
      if (!response.ok) throw new Error('Submission failed')
      setForm({ name: '', email: '', message: '' })
      setStatus('success')
    } catch {
      // Network/service failure: fall back to opening the visitor's mail client.
      openMailClient()
      setStatus('error')
    }
  }

  const fieldClasses =
    'w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-content placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none'

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something together">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <Reveal className="space-y-4">
          <p className="text-base leading-relaxed text-muted">
            I'm open to Software Engineer roles across backend, full-stack and cloud/DevOps. The
            fastest way to reach me is email — or use the form.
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

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-content">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={fieldClasses}
                />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-content">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={fieldClasses}
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-content">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role or project…"
                className={`${fieldClasses} resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
            >
              <HiOutlinePaperAirplane className="h-4 w-4 rotate-90" aria-hidden="true" />
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            {status === 'success' && (
              <p role="status" className="mt-3 text-xs text-emerald-400">
                Thanks — your message has been sent. I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="mt-3 text-xs text-rose-400">
                Couldn't send automatically, so your email client was opened instead. You can also
                email me directly at {profile.email}.
              </p>
            )}
            {status === 'idle' && (
              <p className="mt-3 text-xs text-muted">
                Your message goes straight to my inbox — no account needed.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
