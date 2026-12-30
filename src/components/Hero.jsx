import { Link } from 'react-router-dom'
import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react'
import { useContent } from '../lib/content'
import { CountUp, Marquee, Typewriter } from './Effects'

// Every figure here is taken from the CV or a public repository.
const HIGHLIGHTS = [
  ['5th', 'worldwide, Anatolian Rover Challenge 2023'],
  ['86%', 'accuracy, thesis complaint classifier'],
  ['31', 'browser games published in RetroVerse'],
  ['3.76', 'final semester GPA out of 4.00'],
]
const BUILDING = ['REST APIs and backend services', 'web applications', 'database schemas', 'Android and desktop apps', 'CI/CD pipelines']
const STACK = ['Java', 'Spring Boot', 'TypeScript', 'React', 'Angular', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'Nginx', 'Linux']

export default function Hero() {
  const { profile, syncing } = useContent()
  const { current } = profile

  return (
    <section aria-label="Introduction" aria-busy={syncing} className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop absolute inset-0" />
      <div aria-hidden="true" className="glow absolute -right-40 -top-40 h-[36rem] w-[36rem]" />
      <div className="container-x relative pb-12 pt-10 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="flex items-center gap-3 text-sm font-medium text-muted">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />
              {profile.name} · {profile.tagline}
            </p>
            <h1 className="mt-6 text-[2.75rem] font-bold leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">
              I build software <span className="text-accent">end to end.</span>
            </h1>
            <p className="mt-5 min-h-[3rem] font-mono text-sm sm:min-h-[1.75rem] sm:text-base"><span className="text-accent">&gt; </span>building <Typewriter phrases={BUILDING} /></p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.bio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#projects" onClick={() => document.getElementById('projects')?.scrollIntoView()} className="btn-primary">View projects <ArrowRight size={16} /></Link>
              <a href={profile.cv_url} download className="btn-ghost"><Download size={16} /> Download CV</a>
              <span className="flex">
                <a className="icon-btn h-11 w-11" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
                <a className="icon-btn h-11 w-11" href={`https://linkedin.com/in/${profile.linkedin}`} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
              </span>
            </div>
          </div>

          {profile.profile_image_url && (
            <figure className="mx-auto w-full max-w-sm">
              <div className="relative">
                <span aria-hidden="true" className="float-chip -left-4 top-8">{'{ api }'}</span>
                <span aria-hidden="true" className="float-chip -right-3 top-1/2 [animation-delay:-2s]">&lt;/&gt;</span>
                <span aria-hidden="true" className="float-chip -left-6 bottom-24 [animation-delay:-4s]">SELECT *</span>
                <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-accent" />
                <img src={profile.profile_image_url} alt={`Portrait of ${profile.name}`} width="460" height="460" fetchpriority="high"
                  className="relative aspect-square w-full rounded-[2rem] border border-line bg-white object-cover" />
              </div>
              <figcaption className="card relative -mt-10 mx-4 p-4 shadow-2xl shadow-black/20">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">Now · since {current.since}</p>
                <p className="mt-1.5 font-display text-lg font-semibold leading-tight">{current.role}</p>
                <p className="text-sm text-muted">{current.company}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><MapPin size={13} /> {profile.location}</p>
              </figcaption>
            </figure>
          )}
        </div>

        <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-line gap-px lg:grid-cols-4">
          {HIGHLIGHTS.map(([value, label]) => (
            <div key={value} className="flex flex-col-reverse justify-end bg-surface p-5 sm:p-6">
              <dt className="mt-1 text-xs leading-snug text-muted sm:text-sm">{label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl"><CountUp value={value} /></dd>
            </div>
          ))}
        </dl>
        <div className="mt-8"><Marquee items={STACK} /></div>
      </div>
    </section>
  )
}
