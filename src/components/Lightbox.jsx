import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// A native dialog gives focus trapping, Escape and background inertness.
export default function Lightbox({ src, alt, caption, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
  }, [])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-auto max-w-[min(94vw,64rem)] rounded-2xl border border-line bg-surface p-3 text-fg backdrop:bg-black/80">
      <div className="flex justify-end">
        <button type="button" className="icon-btn" aria-label="Close" onClick={() => ref.current.close()}><X size={20} /></button>
      </div>
      <img src={src} alt={alt} className="mx-auto max-h-[72vh] rounded-lg object-contain" />
      {caption && <p className="px-2 pt-3 text-center text-sm text-muted">{caption}</p>}
    </dialog>
  )
}
