import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import Reveal from './Reveal'

export function StatusBadge({ status }) {
  if (!status) return null
  const tone = status === 'Ongoing' ? 'border-accent/50 text-accent' : status === 'Experimental' ? 'border-dashed border-line text-muted' : 'border-line text-muted'
  return <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone}`}>{status}</span>
}

// Stands in for a screenshot: the project's own architecture, or its stack.
function Cover({ project }) {
  const image = project.images?.[0]
  if (image) {
    return <img src={image} alt={`${project.title} screenshot`} loading="lazy" decoding="async"
      className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${project.portrait ? 'object-contain py-3' : 'object-cover object-top'}`} />
  }
  const steps = project.architecture?.length ? project.architecture : String(project.tech || '').split(',').slice(0, 3)
  return (
    <ol aria-hidden="true" className="flex h-full flex-col justify-center gap-2 bg-gradient-to-br from-accent/15 to-transparent px-[12%] py-3">
      {steps.slice(0, 4).map((s, i) => (
        <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-medium sm:py-2 sm:text-sm">
          <span className="font-mono text-accent">0{i + 1}</span>{s.trim()}
        </li>
      ))}
    </ol>
  )
}

// Large alternating layout used for the featured projects.
export function ProjectShowcase({ project, flip }) {
  return (
    <Reveal as="article" className="card card-hover spotlight group relative grid overflow-hidden lg:grid-cols-12">
      <div className={`relative overflow-hidden bg-accent/10 p-5 sm:p-8 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg shadow-2xl shadow-black/25">
          <Cover project={project} />
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <StatusBadge status={project.status} />
          <span className="font-mono">{[project.category, project.year].filter(Boolean).join(' · ')}</span>
        </div>
        <h3 className="mt-4 text-3xl font-bold tracking-tight">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
        <p className="mt-5 flex flex-wrap gap-1.5">
          {String(project.tech || '').split(',').slice(0, 6).map((t) => <span key={t} className="chip">{t.trim()}</span>)}
        </p>
        <div className="mt-7 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Read the case study <ArrowUpRight size={16} /></span>
          <Links project={project} />
        </div>
      </div>
    </Reveal>
  )
}

function Links({ project }) {
  return (
    <span className="relative z-10 flex">
      {project.github_url && <a className="icon-btn" href={project.github_url} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}><Github size={18} /></a>}
      {project.live_url && <a className="icon-btn" href={project.live_url} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}><ExternalLink size={18} /></a>}
    </span>
  )
}

export default function ProjectCard({ project }) {
  return (
    <Reveal as="article" className="card card-hover spotlight group relative flex flex-col overflow-hidden">
      <div className="aspect-[16/10] overflow-hidden border-b border-line bg-bg"><Cover project={project} /></div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <span className="font-mono">{[project.category, project.year].filter(Boolean).join(' · ')}</span>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="mt-3 text-lg font-semibold">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-4 line-clamp-2 font-mono text-xs text-muted">{project.tech}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">Details <ArrowUpRight size={15} /></span>
          <Links project={project} />
        </div>
      </div>
    </Reveal>
  )
}
