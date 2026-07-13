import { ExternalLink, Folder } from 'lucide-react'
import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects" className="section-pad py-24 border-t border-line">
      <p className="font-mono text-sm text-lime mb-3">04 — Projects</p>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl text-bone mb-12">
        Things I've built
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-7 hover:border-olive/60 hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="flex items-start justify-between mb-5">
                <div className="w-10 h-10 rounded-lg bg-surface2 border border-line flex items-center justify-center">
                  <Folder size={18} className="text-lime" />
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.linkLabel}: ${project.title}`}
                    className="text-muted hover:text-lime transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>

              <h3 className="font-display text-xl text-bone mb-3">{project.title}</h3>
              <p className="text-muted leading-relaxed text-sm">{project.description}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-olive-light bg-surface2 border border-line rounded-full px-3 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-lime hover:text-olive-light transition-colors"
              >
                {project.linkLabel} <ExternalLink size={14} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
