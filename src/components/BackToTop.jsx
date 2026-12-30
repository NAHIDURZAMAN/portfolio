import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top"
      className="card fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center text-muted shadow-lg transition hover:border-accent hover:text-accent">
      <ArrowUp size={18} />
    </button>
  )
}
