import { useEffect, useState } from 'react'
import { reducedMotion, useInView } from '../hooks/useMotion'

// Types each phrase, erases it, moves to the next.
export function Typewriter({ phrases }) {
  const [still] = useState(reducedMotion)
  const [{ i, n, erasing }, set] = useState({ i: 0, n: 0, erasing: false })

  useEffect(() => {
    if (still) return
    const full = phrases[i].length
    const wait = !erasing && n === full ? 1600 : erasing ? 30 : 65
    const t = setTimeout(() => {
      if (!erasing && n === full) set({ i, n, erasing: true })
      else if (erasing && n === 0) set({ i: (i + 1) % phrases.length, n: 0, erasing: false })
      else set({ i, n: n + (erasing ? -1 : 1), erasing })
    }, wait)
    return () => clearTimeout(t)
  }, [i, n, erasing, still, phrases])

  return (
    <>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">{still ? phrases[0] : phrases[i].slice(0, n)}<span className="caret" /></span>
    </>
  )
}

export function CountUp({ value }) {
  const [ref, seen] = useInView()
  const [, num, suffix] = String(value).match(/^([\d.]+)(.*)$/) || []
  const target = Number(num)
  const decimals = num?.split('.')[1]?.length || 0
  const [n, setN] = useState(() => (reducedMotion() ? target : 0))

  useEffect(() => {
    if (!seen || reducedMotion()) return
    let frame
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1)
      setN(target * (1 - (1 - p) ** 3))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, target])

  return <span ref={ref}><span className="sr-only">{value}</span><span aria-hidden="true">{n.toFixed(decimals)}{suffix}</span></span>
}

export function Marquee({ items }) {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : 'Main technologies'} className="flex shrink-0 items-center gap-3 pr-3">
      {items.map((s) => <li key={s} className="whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 font-mono text-sm text-muted">{s}</li>)}
    </ul>
  )
  return <div className="marquee"><div className="marquee-track">{row(false)}{row(true)}</div></div>
}

export function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setP(max > 0 ? Math.min(scrollY / max, 1) : 0)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])
  return <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" style={{ transform: `scaleX(${p})` }} />
}

// Lights up the card under the pointer (see .spotlight in index.css).
export function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const card = e.target.closest?.('.spotlight')
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--x', `${e.clientX - box.left}px`)
      card.style.setProperty('--y', `${e.clientY - box.top}px`)
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
}
