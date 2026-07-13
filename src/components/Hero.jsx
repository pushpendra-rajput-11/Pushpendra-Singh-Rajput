import { ArrowDown, Github, Linkedin, Code2 } from 'lucide-react'
import { profile } from '../data.js'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative section-pad min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-olive/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[24rem] h-[24rem] rounded-full bg-lime/10 blur-[100px]"
      />

      <div className="relative w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        {/* Left: intro */}
        <div>
          <p className="font-mono text-sm text-lime mb-4 tracking-wide">
            {'// available for React.js opportunities'}
          </p>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-bone">
            {profile.name}
          </h1>
          <p className="mt-5 font-display text-xl sm:text-2xl text-olive-light">
            {profile.role} <span className="text-muted">·</span> {profile.subRole}
          </p>
          <p className="mt-6 max-w-xl text-muted leading-relaxed">
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-lime text-ink font-medium px-6 py-3 hover:bg-olive-light transition-colors shadow-glow"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-bone hover:border-olive transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted hover:text-lime transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted hover:text-lime transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.codechef}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CodeChef profile"
              className="text-muted hover:text-lime transition-colors"
            >
              <Code2 size={20} />
            </a>
          </div>
        </div>

        {/* Right: signature code card */}
        <div className="relative">
          <div className="rounded-2xl border border-line bg-surface shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-surface2">
              <span className="w-3 h-3 rounded-full bg-[#5f5a41]" />
              <span className="w-3 h-3 rounded-full bg-[#7a8a4d]" />
              <span className="w-3 h-3 rounded-full bg-olive" />
              <span className="ml-3 font-mono text-xs text-muted">developer.js</span>
            </div>
            <pre className="p-6 font-mono text-[13px] sm:text-sm leading-7 overflow-x-auto">
              <code>
                <span className="text-muted">const</span>{' '}
                <span className="text-lime">developer</span>{' '}
                <span className="text-muted">=</span> {'{'}
                {'\n  '}
                <span className="text-olive-light">name</span>:{' '}
                <span className="text-bone">'Pushpendra Rajput'</span>,
                {'\n  '}
                <span className="text-olive-light">role</span>:{' '}
                <span className="text-bone">'Frontend Developer'</span>,
                {'\n  '}
                <span className="text-olive-light">learning</span>:{' '}
                <span className="text-bone">'React.js'</span>,
                {'\n  '}
                <span className="text-olive-light">stack</span>: [
                {'\n    '}
                <span className="text-bone">'HTML5'</span>,{' '}
                <span className="text-bone">'CSS3'</span>,
                {'\n    '}
                <span className="text-bone">'JavaScript'</span>,{' '}
                <span className="text-bone">'React.js'</span>,
                {'\n    '}
                <span className="text-bone">'Tailwind CSS'</span>
                {'\n  '}],
                {'\n  '}
                <span className="text-olive-light">basedIn</span>:{' '}
                <span className="text-bone">'Indore, India'</span>,
                {'\n  '}
                <span className="text-olive-light">shipping</span>:{' '}
                <span className="text-lime">true</span>,
                {'\n'}
                {'};'}
              </code>
            </pre>
          </div>
          <div
            aria-hidden="true"
            className="absolute -z-10 -bottom-6 -left-6 w-full h-full rounded-2xl border border-olive/40"
          />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted hover:text-lime transition-colors"
      >
        <span className="font-mono text-xs">scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
