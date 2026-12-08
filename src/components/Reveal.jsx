import { motion, useReducedMotion } from 'framer-motion'

// Fade + rise reveal on scroll. Respects prefers-reduced-motion by rendering
// the content immediately without animating.
export function Reveal({ children, className = '', delay = 0, y = 18, as = 'div' }) {
  const reduceMotion = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  if (reduceMotion) {
    return <MotionTag className={className}>{children}</MotionTag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
