import Reveal from './Reveal'

export default function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <Reveal as="header" className="mb-12 grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />{eyebrow}
            </p>
            <h2 id={`${id}-title`} className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
          </div>
          {intro && <p className="leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
