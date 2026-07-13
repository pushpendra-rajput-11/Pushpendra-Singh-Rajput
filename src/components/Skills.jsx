import { skillGroups } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="section-pad py-24 border-t border-line">
      <p className="font-mono text-sm text-lime mb-3">02 — Skills</p>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl text-bone mb-12">
        Tools I reach for
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="rounded-2xl border border-line bg-surface p-6 hover:border-olive/60 transition-colors"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-sm text-bone bg-surface2 border border-line rounded-full px-3 py-1.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
