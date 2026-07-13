import { Briefcase } from 'lucide-react'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="section-pad py-24 border-t border-line">
      <p className="font-mono text-sm text-lime mb-3">03 — Experience</p>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl text-bone mb-12">
        Where I've worked
      </h2>

      <div className="space-y-10">
        {experience.map((job) => (
          <div
            key={job.company}
            className="grid md:grid-cols-[220px_1fr] gap-6 md:gap-10 border-l-2 border-olive/40 pl-6 md:pl-10 relative"
          >
            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-lime shadow-glow" />

            <div>
              <p className="font-mono text-sm text-muted">{job.period}</p>
              <div className="flex items-center gap-2 mt-2">
                <Briefcase size={16} className="text-lime" />
                <p className="text-bone font-medium">{job.company}</p>
              </div>
              <p className="text-sm text-muted mt-1">{job.location}</p>
            </div>

            <div>
              <h3 className="font-display text-xl text-bone mb-4">{job.title}</h3>
              <ul className="space-y-3">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-muted leading-relaxed">
                    <span className="text-lime mt-2 w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
