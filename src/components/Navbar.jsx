import { useEffect, useMemo, useState } from 'react'
import {
  HiOutlineDownload,
  HiOutlineMenuAlt3,
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineX,
} from 'react-icons/hi'
import { navLinks, profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { useActiveSection } from '../hooks/useActiveSection'
import { assetUrl } from '../lib/assets'

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const ids = useMemo(() => navLinks.map((link) => link.id), [])
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu when resizing up to desktop.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const isDark = theme === 'dark'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-line bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between px-6">
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-content transition-colors hover:text-accent"
        >
          arthi<span className="text-accent">.dev</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-content'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-9 w-9 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:text-content hover:border-accent/50"
          >
            {isDark ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
          </button>

          <a
            href={assetUrl(profile.resumeUrl)}
            download
            className="hidden items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-strong sm:inline-flex"
          >
            <HiOutlineDownload className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-9 w-9 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:text-content md:hidden"
          >
            {menuOpen ? (
              <HiOutlineX className="h-5 w-5" />
            ) : (
              <HiOutlineMenuAlt3 className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="animate-fade-in border-t border-line bg-bg/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex w-full max-w-content flex-col px-6 py-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-accent' : 'text-muted hover:text-content'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={assetUrl(profile.resumeUrl)}
              download
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
            >
              <HiOutlineDownload className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
