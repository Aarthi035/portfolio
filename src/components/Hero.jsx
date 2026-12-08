import { motion, useReducedMotion } from 'framer-motion'
import { FaEnvelope, FaGithub } from 'react-icons/fa'
import { HiOutlineDownload, HiOutlineArrowRight } from 'react-icons/hi'
import { profile } from '../data/profile'
import { assetUrl } from '../lib/assets'

export function Hero() {
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: 0.05 },
    },
  }

  const item = reduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-0 left-[-80px] h-[320px] w-[320px] rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-content items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-xs text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold tracking-tight text-content sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 text-xl font-semibold text-content sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-2 font-mono text-sm text-accent sm:text-base"
          >
            {profile.subtitle}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
            >
              View Projects
              <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={assetUrl(profile.resumeUrl)}
              download
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-content transition-colors hover:border-accent/50 hover:text-accent"
            >
              <HiOutlineDownload className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <span className="mx-1 hidden h-6 w-px bg-line sm:block" />

            <div className="flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="grid h-10 w-10 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <FaEnvelope className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="order-first justify-self-center lg:order-last"
        >
          <div className="photo-frame rounded-[34px] p-[3px] shadow-glow">
            <img
              src={assetUrl(profile.photo)}
              alt={profile.photoAlt}
              width="360"
              height="360"
              loading="eager"
              decoding="async"
              className="h-[220px] w-[220px] rounded-[31px] bg-surface object-cover sm:h-[300px] sm:w-[300px] lg:h-[340px] lg:w-[340px]"
              style={{ objectPosition: 'center 18%' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
