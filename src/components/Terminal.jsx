import { useEffect, useMemo, useState } from 'react'
import { reducedMotion, useInView } from '../hooks/useMotion'
import { useContent } from '../lib/content'

// "Sep 2026 – Present" -> a sortable number for its start month.
const started = (period) => {
  const [month, year] = period.split(' ')
  return Number(year) * 12 + 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(month) / 3
}

// A short shell session built from the same content as the rest of the page.
export default function Terminal() {
  const { profile, skills, experience, education } = useContent()
  const script = useMemo(() => [
    ['whoami', [`${profile.name}, ${profile.tagline.toLowerCase()} in ${profile.location}`]],
    ['cat languages.txt', [skills[0]?.items]],
    ['git log --oneline career', [...experience].sort((a, b) => started(b.period) - started(a.period)).map((e) => `* ${e.period.split(' – ')[0]}  ${e.role}`)],
    ['cat education.txt', [education[0]?.degree]],
  ], [profile, skills, experience, education])

  const total = script.reduce((n, [cmd]) => n + cmd.length + 4, 0)
  const [ref, seen] = useInView()
  const [step, setStep] = useState(() => (reducedMotion() ? total : 0))

  useEffect(() => {
    if (!seen || step >= total) return
    const t = setTimeout(() => setStep((s) => s + 1), 45)
    return () => clearTimeout(t)
  }, [seen, step, total])

  let left = step
  return (
    <div ref={ref} className="overflow-hidden rounded-3xl border border-[#2b2b32] bg-[#0f0f13] text-[#e9e7e2] shadow-2xl shadow-black/25">
      <div className="flex items-center gap-2 border-b border-[#2b2b32] px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[#a6a39e]">~/nahidur</span>
      </div>
      <div className="min-h-[21rem] space-y-3 p-5 font-mono text-[13px] leading-relaxed">
        {script.map(([cmd, output]) => {
          if (left <= 0) return null
          const typed = cmd.slice(0, left)
          left -= cmd.length + 4
          return (
            <div key={cmd}>
              <p><span className="text-[#ff8a4c]">$ </span>{typed}{left < 0 && <span className="caret" />}</p>
              {left >= 0 && output.map((line) => <p key={line} className="whitespace-pre-wrap text-[#a6a39e]">{line}</p>)}
            </div>
          )
        })}
      </div>
    </div>
  )
}
