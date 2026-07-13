import { useState } from 'react'
import { Mail, Phone, Copy, Check, Send } from 'lucide-react'
import { profile } from '../data.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Please add a short message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="section-pad py-24 border-t border-line">
      <p className="font-mono text-sm text-lime mb-3">06 — Contact</p>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl text-bone mb-4">
        Let's build something
      </h2>
      <p className="text-muted max-w-xl mb-12">
        Open to Frontend and React.js roles. The fastest way to reach me is email —
        or use the form and it'll open straight in your mail app.
      </p>

      <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-10">
        <div className="space-y-4">
          <button
            onClick={copyEmail}
            className="w-full flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-5 py-4 hover:border-olive/60 transition-colors text-left"
          >
            <span className="flex items-center gap-3">
              <Mail size={18} className="text-lime shrink-0" />
              <span className="text-bone text-sm break-all">{profile.email}</span>
            </span>
            {copied ? (
              <Check size={16} className="text-lime shrink-0" />
            ) : (
              <Copy size={16} className="text-muted shrink-0" />
            )}
          </button>

          <a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            className="w-full flex items-center gap-3 rounded-xl border border-line bg-surface px-5 py-4 hover:border-olive/60 transition-colors"
          >
            <Phone size={18} className="text-lime shrink-0" />
            <span className="text-bone text-sm">{profile.phone}</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="block font-mono text-xs text-muted mb-2">
              NAME
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg bg-surface border border-line px-4 py-3 text-bone placeholder:text-muted/60 focus:border-lime outline-none transition-colors"
              placeholder="Your name"
            />
            {errors.name && <p className="text-xs text-lime mt-1.5">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block font-mono text-xs text-muted mb-2">
              EMAIL
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg bg-surface border border-line px-4 py-3 text-bone placeholder:text-muted/60 focus:border-lime outline-none transition-colors"
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-xs text-lime mt-1.5">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="block font-mono text-xs text-muted mb-2">
              MESSAGE
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-lg bg-surface border border-line px-4 py-3 text-bone placeholder:text-muted/60 focus:border-lime outline-none transition-colors resize-none"
              placeholder="Tell me a bit about the role or project..."
            />
            {errors.message && <p className="text-xs text-lime mt-1.5">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-lime text-ink font-medium px-6 py-3 hover:bg-olive-light transition-colors"
          >
            {sent ? 'Opening mail app…' : 'Send message'}
            <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  )
}
