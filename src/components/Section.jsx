import { Reveal } from './Reveal'

// Consistent section shell: anchor id, spacing, eyebrow + title heading.
export function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-content px-6">
        {(eyebrow || title) && (
          <Reveal className="mb-10 sm:mb-14">
            {eyebrow && (
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-content sm:text-4xl">
                {title}
              </h2>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
