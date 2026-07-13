import { GraduationCap, MapPin } from 'lucide-react'
import { profile, education } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section-pad py-24 border-t border-line">
      <div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-12">
        <div>
          <p className="font-mono text-sm text-lime mb-3">01 — About</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-bone">
            Building for the browser,
            <br />
            one component at a time.
          </h2>
        </div>

        <div className="space-y-6">
          <p className="text-muted leading-relaxed text-lg">
            I'm a frontend developer based in {profile.location.split(',')[0]}, focused on
            translating designs into fast, responsive interfaces. My daily work spans
            HTML, CSS, JavaScript and WordPress on live client sites — and I'm actively
            building out my React.js skill set through hands-on projects like this one.
          </p>
          <p className="text-muted leading-relaxed text-lg">
            I care about the small details: alignment, spacing, hover states, load
            performance, and making sure a layout holds up on every screen size, not
            just the one on my desk.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-5 py-4">
              <MapPin size={18} className="text-lime shrink-0" />
              <span className="text-sm text-bone">{profile.location}</span>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-line bg-surface px-5 py-4">
              <GraduationCap size={18} className="text-lime shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-bone">{education.degree}</p>
                <p className="text-muted mt-0.5">
                  {education.school} · {education.period}
                </p>
                <p className="text-muted mt-0.5">{education.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
