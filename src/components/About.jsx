import { AppWindow, Blocks, Building2, Database, RefreshCw, Server, ShieldCheck, Smartphone } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import Terminal from './Terminal'
import { useContent } from '../lib/content'
import { expertise } from '../content/site'

export function About() {
  const { profile } = useContent()
  return (
    <Section id="about" eyebrow="About" title="Engineering that has to work on Monday morning">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {[].concat(profile.about || []).map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal><Terminal /></Reveal>
      </div>
    </Section>
  )
}

// Icon and width per card, in the order of `expertise`.
const LAYOUT = [
  [AppWindow, 'lg:col-span-2'], [Building2, ''], [Blocks, ''],
  [Database, ''], [RefreshCw, ''], [Server, 'lg:col-span-2'],
  [Smartphone, 'lg:col-span-2'], [ShieldCheck, 'lg:col-span-2'],
]
const PIPELINE = ['Design', 'Build', 'Test', 'Deploy', 'Maintain']

export function Expertise() {
  const { skills } = useContent()
  return (
    <Section id="expertise" eyebrow="Expertise" title="From first schema to running server"
      intro="One engineer across the whole delivery path, with testing built into it.">
      <Reveal as="ol" className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {PIPELINE.map((step, i) => (
          <li key={step} style={{ animationDelay: `${i * 1.2}s` }} className="pipeline-step rounded-2xl border border-line bg-surface px-4 py-3 last:col-span-2 sm:last:col-span-1">
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <span className="block font-display font-semibold">{step}</span>
          </li>
        ))}
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {expertise.map((e, i) => {
          const [Icon, span] = LAYOUT[i % LAYOUT.length]
          return (
            <Reveal key={e.title} delay={(i % 4) * 90} className={`card card-hover spotlight group p-6 ${span}`}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-on-accent"><Icon size={20} /></span>
              <h3 className="mt-5 text-lg font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{e.text}</p>
            </Reveal>
          )
        })}
      </div>
      <Reveal as="dl" className="card mt-10 divide-y divide-line px-2">
        {skills.map((s) => (
          <div key={s.category} className="grid gap-3 px-4 py-5 md:grid-cols-[220px_1fr]">
            <dt className="font-display font-semibold">{s.category}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {s.items.split(',').map((i) => i.trim()).filter(Boolean).map((i) => <span key={i} className="chip">{i}</span>)}
            </dd>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
