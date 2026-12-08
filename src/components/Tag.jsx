// Small code-style chip used for tech stacks, tags and labels.
export function Tag({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line bg-surface text-muted',
    accent: 'border-accent/40 bg-accent/10 text-accent',
    secondary: 'border-secondary/40 bg-secondary/10 text-secondary',
  }
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs leading-5 ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
