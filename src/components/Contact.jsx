import { useRef, useState } from 'react'
import { Download, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { useContent } from '../lib/content'
import { supabase } from '../lib/supabase'

const EMPTY = { name: '', email: '', message: '', website: '' }

export default function Contact() {
  const { profile } = useContent()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState({ type: 'idle' })
  const lastSent = useRef(0)
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const mailto = () => `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)}`

  const submit = async (e) => {
    e.preventDefault()
    if (form.website) { setStatus({ type: 'sent' }); return } // honeypot: bots fill this
    const clean = { name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }
    if (clean.name.length < 2 || clean.message.length < 10) {
      setStatus({ type: 'error', text: 'Please enter your name and a message of at least 10 characters.' }); return
    }
    if (Date.now() - lastSent.current < 30000) {
      setStatus({ type: 'error', text: 'Please wait a moment before sending another message.' }); return
    }
    setStatus({ type: 'sending' })
    const { error } = supabase ? await supabase.from('contact_messages').insert(clean) : { error: true }
    if (error) {
      // No backend, or it refused: hand the message to the visitor's mail app.
      window.location.href = mailto()
      setStatus({ type: 'mail' })
      return
    }
    lastSent.current = Date.now()
    setForm(EMPTY)
    setStatus({ type: 'sent' })
  }

  const links = [
    [Mail, profile.email, `mailto:${profile.email}`],
    [Linkedin, `linkedin.com/in/${profile.linkedin}`, `https://linkedin.com/in/${profile.linkedin}`],
    [Github, `github.com/${profile.github}`, `https://github.com/${profile.github}`],
  ]

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s talk." intro="Questions about my work, collaboration or an opportunity: send a message or reach me directly.">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-3">
          {links.map(([Icon, label, href]) => (
            <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card card-hover flex items-center gap-3 px-4 py-3.5 text-sm">
              <Icon size={18} className="shrink-0 text-accent" /><span className="break-all">{label}</span>
            </a>
          ))}
          <a href={profile.cv_url} download className="btn-ghost w-full"><Download size={16} /> Download CV</a>
        </Reveal>
        <Reveal as="form" onSubmit={submit} className="card space-y-4 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Name
              <input className="input mt-1.5" name="name" value={form.name} onChange={set} required minLength={2} maxLength={80} autoComplete="name" />
            </label>
            <label className="block text-sm font-medium">Email
              <input className="input mt-1.5" type="email" name="email" value={form.email} onChange={set} required maxLength={120} autoComplete="email" />
            </label>
          </div>
          <label className="block text-sm font-medium">Message
            <textarea className="input mt-1.5 resize-y" name="message" rows={5} value={form.message} onChange={set} required minLength={10} maxLength={3000} />
          </label>
          <input name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
          <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status.type === 'sending'}>
            {status.type === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            {status.type === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className={`text-sm ${status.type === 'error' ? 'text-red-600 dark:text-red-400' : 'text-muted'}`}>
            {status.type === 'sent' && 'Thank you. Your message has been sent.'}
            {status.type === 'mail' && <>Your email app should open with the message filled in. If it does not, write to {profile.email}.</>}
            {status.type === 'error' && status.text}
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
