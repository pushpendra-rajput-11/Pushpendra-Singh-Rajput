import { Github, Linkedin, Code2, ArrowUp } from 'lucide-react'
import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="section-pad py-10 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-6">
      <p className="font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
      </p>

      <div className="flex items-center gap-5">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="text-muted hover:text-lime transition-colors"
        >
          <Github size={18} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="text-muted hover:text-lime transition-colors"
        >
          <Linkedin size={18} />
        </a>
        <a
          href={profile.codechef}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="CodeChef profile"
          className="text-muted hover:text-lime transition-colors"
        >
          <Code2 size={18} />
        </a>
        <a
          href="#home"
          aria-label="Back to top"
          className="text-muted hover:text-lime transition-colors border border-line rounded-full p-2 hover:border-olive"
        >
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
