import { FaEnvelope, FaGithub } from 'react-icons/fa'
import { profile } from '../data/profile'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex w-full max-w-content flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-xs text-muted sm:inline">
            Built with React, Vite &amp; Tailwind CSS
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-muted transition-colors hover:text-accent"
          >
            <FaGithub className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className="text-muted transition-colors hover:text-accent"
          >
            <FaEnvelope className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
