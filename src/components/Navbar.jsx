import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { ScrollProgress } from './Effects'

const LINKS = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (pathname !== '/') { setActive(''); return }
    const onScroll = () => {
      let id = ''
      for (const [key] of LINKS) {
        const el = document.getElementById(key)
        if (el && el.getBoundingClientRect().top < 140) id = key
      }
      setActive(id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const link = (id, label, mobile) => (
    <Link
      key={id}
      to={`/#${id}`}
      onClick={() => { setOpen(false); document.getElementById(id)?.scrollIntoView() }}
      aria-current={active === id ? 'true' : undefined}
      className={`rounded-md text-sm font-medium transition hover:text-fg ${mobile ? 'px-2 py-3' : 'px-3 py-2'} ${active === id ? 'text-accent' : 'text-muted'}`}
    >
      {label}
    </Link>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" onClick={() => window.scrollTo(0, 0)} className="font-display text-lg font-bold tracking-tight">
          Nahidur Zaman<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">{LINKS.map(([id, label]) => link(id, label))}</nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={toggle} className="icon-btn" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" onClick={() => setOpen((o) => !o)} className="icon-btn lg:hidden" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="container-x flex flex-col border-t border-line py-3 lg:hidden">
          {LINKS.map(([id, label]) => link(id, label, true))}
        </nav>
      )}
      <ScrollProgress />
    </header>
  )
}
