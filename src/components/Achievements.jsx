import { CheckCircle2 } from 'lucide-react'
import { achievements } from '../data.js'

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad py-24 border-t border-line">
      <p className="font-mono text-sm text-lime mb-3">05 — Achievements</p>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl text-bone mb-12">
        Training &amp; milestones
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        {achievements.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface px-5 py-4 hover:border-olive/60 transition-colors"
          >
            <CheckCircle2 size={18} className="text-lime shrink-0" />
            <span className="text-bone text-sm">{item}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
