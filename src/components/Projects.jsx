import { useMemo, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { HiOutlineExternalLink } from 'react-icons/hi'
import { projectFilters, projects } from '../data/projects'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { Tag } from './Tag'

function ProjectCard({ project }) {
  const { featured } = project
  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow ${
        featured ? 'p-6 sm:p-8' : 'p-6'
      }`}
    >
      {featured && (
        <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
          Featured
        </span>
      )}

      <h3 className={`font-bold text-content ${featured ? 'text-2xl' : 'text-lg'}`}>
        {project.title}
      </h3>
      <p className={`mt-2 leading-relaxed text-muted ${featured ? 'text-base' : 'text-sm'}`}>
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Tag key={tech} tone="accent">
            {tech}
          </Tag>
        ))}
      </div>

      <ul className={`mt-5 space-y-2 ${featured ? 'sm:columns-1' : ''}`}>
        {project.bullets.map((bullet, index) => (
          <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {(project.links?.github || project.links?.live) && (
        <div className="mt-6 flex flex-wrap gap-3 pt-2">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="inline-flex items-center gap-2 rounded-md border border-line bg-bg px-4 py-2 text-sm font-semibold text-content transition-colors hover:border-accent/50 hover:text-accent"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          )}
          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex items-center gap-2 rounded-md border border-line bg-bg px-4 py-2 text-sm font-semibold text-content transition-colors hover:border-accent/50 hover:text-accent"
            >
              <HiOutlineExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.tags.includes(activeFilter))
  }, [activeFilter])

  const featured = filtered.filter((project) => project.featured)
  const standard = filtered.filter((project) => !project.featured)

  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div
        role="group"
        aria-label="Filter projects by tag"
        className="mb-8 flex flex-wrap gap-2"
      >
        {projectFilters.map((filter) => {
          const isActive = activeFilter === filter
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-white'
                  : 'border-line bg-surface text-muted hover:border-accent/50 hover:text-content'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div className="space-y-5">
        {featured.map((project, index) => (
          <Reveal key={project.id} delay={Math.min(index * 0.05, 0.2)}>
            <ProjectCard project={project} />
          </Reveal>
        ))}

        {standard.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {standard.map((project, index) => (
              <Reveal key={project.id} delay={Math.min(index * 0.05, 0.2)} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <p className="rounded-xl border border-line bg-surface px-5 py-8 text-center text-sm text-muted">
            No projects match this filter yet.
          </p>
        )}
      </div>
    </Section>
  )
}
