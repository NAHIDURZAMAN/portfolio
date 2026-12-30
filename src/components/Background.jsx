import { useState } from 'react'
import { Award, GraduationCap, Trophy, Users } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { useContent } from '../lib/content'

export function Experience() {
  const { experience } = useContent()
  return (
    <Section id="experience" eyebrow="Experience" title="Where I have worked">
      <ol className="space-y-4">
        {experience.map((e, n) => (
          <Reveal as="li" key={`${e.company}-${e.period}`} className="card grid gap-5 p-6 sm:p-8 md:grid-cols-[260px_1fr] md:gap-10">
            <div>
              <p className={`inline-block rounded-full px-3 py-1 font-mono text-xs ${n === 0 ? 'bg-accent text-on-accent' : 'border border-line text-muted'}`}>{e.period}</p>
              <h3 className="mt-4 text-xl font-semibold leading-snug">{e.role}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{e.company}</p>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
              {e.points.map((p) => (
                <li key={p} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Rows({ title, icon: Icon, items, onImage }) {
  if (!items.length) return null
  return (
    <Reveal className="card p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-semibold"><Icon size={17} className="text-accent" /> {title}</h3>
      <ul className="mt-4 divide-y divide-line">
        {items.map((i) => (
          <li key={i.key} className="py-3 first:pt-0 last:pb-0">
            <p className="text-sm font-medium">{i.title}</p>
            <p className="mt-0.5 text-xs text-muted">{i.meta}</p>
            {i.note && <p className="mt-1.5 text-sm text-muted">{i.note}</p>}
            {i.image && <button type="button" onClick={() => onImage(i)} className="mt-1.5 text-xs font-semibold text-accent hover:underline">View certificate</button>}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function Education() {
  const { education, certifications, achievements, clubs } = useContent()
  const [open, setOpen] = useState(null)
  const award = (c) => ({ key: c.title, title: c.title, meta: [c.issuer, c.date].filter(Boolean).join(' · '), image: c.image_url })
  return (
    <Section id="education" eyebrow="Background" title="Education, certifications and achievements">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <Rows title="Education" icon={GraduationCap} items={education.map((e) => ({ key: e.degree, title: e.degree, meta: `${e.institution} · ${e.period}`, note: e.note }))} />
          <Rows title="Leadership" icon={Users} items={clubs.map((c) => ({ key: c.org + c.role, title: c.role, meta: `${c.org} · ${c.period}` }))} />
        </div>
        <div className="space-y-5">
          <Rows title="Achievements" icon={Trophy} items={achievements.map(award)} onImage={setOpen} />
          <Rows title="Certifications" icon={Award} items={certifications.map(award)} onImage={setOpen} />
        </div>
      </div>
      {open && <Lightbox src={open.image} alt={open.title} caption={open.title} onClose={() => setOpen(null)} />}
    </Section>
  )
}

export function Gallery() {
  const { gallery } = useContent()
  const [open, setOpen] = useState(null)
  const [filter, setFilter] = useState('all')
  if (!gallery.length) return null
  const categories = ['all', ...new Set(gallery.map((g) => g.category).filter(Boolean))]
  const shown = filter === 'all' ? gallery : gallery.filter((g) => g.category === filter)
  return (
    <Section id="gallery" eyebrow="Gallery" title="Moments">
      <div role="group" aria-label="Filter photos" className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" onClick={() => setFilter(c)} aria-pressed={filter === c}
            className={`rounded-full border px-4 py-2 text-sm capitalize transition ${filter === c ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted hover:text-accent'}`}>{c}</button>
        ))}
      </div>
      <div className="columns-2 gap-3 md:columns-3 lg:columns-4">
        {shown.map((g) => (
          <button key={g.id} type="button" onClick={() => setOpen(g)} className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl border border-line transition hover:border-accent">
            <img src={g.image_url} alt={g.title} loading="lazy" className="w-full" />
          </button>
        ))}
      </div>
      {open && <Lightbox src={open.image_url} alt={open.title} caption={[open.title, open.description].filter(Boolean).join(': ')} onClose={() => setOpen(null)} />}
    </Section>
  )
}
