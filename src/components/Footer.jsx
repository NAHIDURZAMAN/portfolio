import { Link } from 'react-router-dom'
import { Github, Linkedin, Lock, Mail } from 'lucide-react'
import { useContent } from '../lib/content'

export default function Footer() {
  const { profile } = useContent()
  return (
    <footer className="border-t border-line py-8">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">© {new Date().getFullYear()} {profile.name} {profile.alias}</p>
        <div className="flex items-center gap-1">
          <a className="icon-btn" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a className="icon-btn" href={`https://linkedin.com/in/${profile.linkedin}`} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          <Link className="icon-btn" to="/admin" aria-label="Admin sign in"><Lock size={16} /></Link>
        </div>
      </div>
    </footer>
  )
}
