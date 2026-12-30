import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import Section from './Section'
import { useContent } from '../lib/content'

const HIDDEN = new Set(['New-', 'Food', 'food-donation', 'tushar_demo', 'NGINX', 'Php-Menufest', 'Php-Menufest-2'])

// Loads only when scrolled near, to stay within GitHub's unauthenticated limit.
export default function GitHubRepos() {
  const { profile } = useContent()
  const ref = useRef(null)
  const [state, setState] = useState({ status: 'idle', repos: [] })

  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      setState({ status: 'loading', repos: [] })
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(profile.github)}/repos?sort=pushed&per_page=30`, { signal: controller.signal })
        if (!res.ok) throw new Error(res.status)
        const repos = (await res.json()).filter((r) => !r.fork && r.language && !HIDDEN.has(r.name)).slice(0, 6)
        setState({ status: 'done', repos })
      } catch (e) {
        if (e.name !== 'AbortError') setState({ status: 'error', repos: [] })
      }
    }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { io.disconnect(); load() } }, { rootMargin: '300px' })
    io.observe(ref.current)
    return () => { io.disconnect(); controller.abort() }
  }, [profile.github])

  return (
    <div ref={ref}>
      <Section id="github" eyebrow="GitHub" title="Recently updated repositories">
        {state.status === 'error' && <p className="mb-6 text-muted">GitHub could not be reached just now.</p>}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(state.status === 'idle' || state.status === 'loading') && [0, 1, 2, 3, 4, 5].map((i) => <li key={i} aria-hidden="true" className="card h-28 animate-pulse" />)}
          {state.repos.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noreferrer" className="card card-hover flex h-full flex-col p-5">
                <span className="flex items-center justify-between gap-2 font-mono text-sm font-medium">
                  <span className="truncate">{r.name}</span><ArrowUpRight size={15} className="shrink-0 text-muted" />
                </span>
                {r.description && <span className="mt-2 line-clamp-2 text-sm text-muted">{r.description}</span>}
                <span className="mt-auto pt-3 text-xs text-muted">{r.language} · updated {new Date(r.pushed_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="btn-ghost mt-8"><Github size={16} /> All repositories</a>
      </Section>
    </div>
  )
}
