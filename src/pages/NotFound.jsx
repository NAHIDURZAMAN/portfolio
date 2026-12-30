import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useMeta } from '../hooks/useMeta'

export default function NotFound() {
  useMeta('Page not found | Nahidur Zaman', 'The page you asked for does not exist.', { noindex: true })
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">The address may be mistyped, or the page has moved.</p>
      <Link to="/" className="btn-primary mt-8"><ArrowLeft size={16} /> Back to home</Link>
    </div>
  )
}
