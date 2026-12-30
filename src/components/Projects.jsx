import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Section from './Section'
import ProjectCard, { ProjectShowcase } from './ProjectCard'
import { useContent } from '../lib/content'

export default function Projects() {
  const { projects } = useContent()
  const [params, setParams] = useSearchParams()
  const filter = params.get('filter') || 'Featured'

  const filters = useMemo(() => ['Featured', 'All', ...new Set(projects.map((p) => p.category).filter(Boolean))], [projects])
  const shown = projects.filter((p) => (filter === 'All' ? true : filter === 'Featured' ? p.featured : p.category === filter))

  const choose = (f) => setParams(f === 'Featured' ? {} : { filter: f }, { replace: true, preventScrollReset: true })

  return (
    <Section id="projects" eyebrow="Projects" title="Things I have built"
      intro="Personal, academic and volunteer projects. Work built for my employer is not shown here.">
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" onClick={() => choose(f)} aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${filter === f ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted hover:border-accent hover:text-accent'}`}>
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      {!shown.length && <p className="text-muted">No projects in this category yet.</p>}
      {filter === 'Featured' ? (
        <div className="space-y-6">
          {shown.map((p, i) => <ProjectShowcase key={p.slug} project={p} flip={i % 2 === 1} />)}
          <button type="button" onClick={() => choose('All')} className="btn-ghost">Show all {projects.length} projects</button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => <ProjectCard key={`${filter}-${p.slug}`} project={p} />)}
        </div>
      )}
    </Section>
  )
}
