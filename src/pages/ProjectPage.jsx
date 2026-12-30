import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react'
import NotFound from './NotFound'
import Lightbox from '../components/Lightbox'
import { StatusBadge } from '../components/ProjectCard'
import { useContent } from '../lib/content'
import { useMeta } from '../hooks/useMeta'

function Block({ title, children }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3 leading-relaxed text-muted">{children}</div>
    </section>
  )
}

function Details({ project, next }) {
  const [open, setOpen] = useState(null)
  useMeta(`${project.title} | Nahidur Zaman`, project.description, { path: `/projects/${project.slug}` })
  const list = (items) => <ul className="list-disc space-y-2 pl-5 marker:text-accent">{items.map((i) => <li key={i}>{i}</li>)}</ul>

  return (
    <article className="container-x max-w-4xl py-10 sm:py-14">
      <Link to="/#projects" className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-muted hover:text-accent"><ArrowLeft size={15} /> All projects</Link>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted">
        <StatusBadge status={project.status} />
        <span className="font-mono">{[project.category, project.year].filter(Boolean).join(' · ')}</span>
      </div>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.description}</p>
      {(project.github_url || project.live_url) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-primary"><ExternalLink size={16} /> Live demo</a>}
          {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer" className="btn-ghost"><Github size={16} /> Source code</a>}
        </div>
      )}

      {project.images.length > 0 && (
        <div className={`mt-10 grid gap-3 ${project.portrait ? 'grid-cols-3' : 'sm:grid-cols-2'}`}>
          {project.images.map((src, i) => (
            <button key={src} type="button" onClick={() => setOpen(src)} aria-label={`Enlarge screenshot ${i + 1}`}
              className={`overflow-hidden rounded-xl border border-line transition hover:border-accent ${!project.portrait && i === 0 ? 'sm:col-span-2' : ''}`}>
              <img src={src} alt={`${project.title} screenshot ${i + 1}`} loading={i ? 'lazy' : 'eager'} className="w-full" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-10">
        {project.problem && <Block title="The problem"><p>{project.problem}</p></Block>}
        {project.solution && <Block title="The solution"><p>{project.solution}</p></Block>}
        {project.role && <Block title="My role"><p>{project.role}</p></Block>}
        {project.contributions.length > 0 && <Block title="Technical contributions">{list(project.contributions)}</Block>}
        {project.features.length > 0 && <Block title="Features">{list(project.features)}</Block>}
        {project.architecture.length > 0 && (
          <Block title="Architecture">
            <ol className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              {project.architecture.map((step, i) => (
                <li key={step} className="flex flex-col items-center gap-2 sm:flex-row">
                  {i > 0 && <ArrowRight aria-hidden="true" size={15} className="rotate-90 text-accent sm:rotate-0" />}
                  <span className="card px-3 py-2 text-sm text-fg">{step}</span>
                </li>
              ))}
            </ol>
          </Block>
        )}
        {project.tech && (
          <Block title="Technologies">
            <p className="flex flex-wrap gap-1.5">{project.tech.split(',').map((t) => <span key={t} className="chip">{t.trim()}</span>)}</p>
          </Block>
        )}
      </div>

      {next && (
        <Link to={`/projects/${next.slug}`} className="card card-hover mt-4 flex items-center justify-between gap-4 p-5">
          <span><span className="block font-mono text-xs text-muted">Next project</span><span className="font-semibold">{next.title}</span></span>
          <ArrowRight size={18} className="text-accent" />
        </Link>
      )}
      {open && <Lightbox src={open} alt={`${project.title} screenshot`} onClose={() => setOpen(null)} />}
    </article>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const { projects, syncing } = useContent()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) {
    return syncing ? <p role="status" className="container-x py-24 text-center text-muted">Loading project…</p> : <NotFound />
  }
  return <Details key={slug} project={projects[index]} next={projects.length > 1 ? projects[(index + 1) % projects.length] : null} />
}
