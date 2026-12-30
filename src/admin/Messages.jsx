import { useCallback, useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function Messages() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    const res = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100)
    if (res.error) setError(res.error.message)
    setRows(res.data || [])
  }, [])
  useEffect(() => { load() }, [load])

  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return
    const res = await supabase.from('contact_messages').delete().eq('id', id)
    if (res.error) setError(res.error.message)
    load()
  }

  if (!rows) return <p role="status" className="text-muted">Loading…</p>
  return (
    <div className="space-y-3">
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {!rows.length && !error && <p className="text-sm text-muted">No messages yet.</p>}
      {rows.map((m) => (
        <article key={m.id} className="card p-4">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-semibold">{m.name} <a className="break-all font-normal text-accent" href={`mailto:${m.email}`}>{m.email}</a></p>
            <button type="button" className="icon-btn" aria-label={`Delete message from ${m.name}`} onClick={() => remove(m.id)}><Trash2 size={15} /></button>
          </div>
          <p className="whitespace-pre-wrap text-sm text-muted">{m.message}</p>
          <p className="mt-2 text-xs text-muted">{new Date(m.created_at).toLocaleString('en-GB')}</p>
        </article>
      ))}
    </div>
  )
}
