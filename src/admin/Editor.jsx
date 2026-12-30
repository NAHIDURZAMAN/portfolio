import { useCallback, useEffect, useState } from 'react'
import { Loader2, Plus, Trash2 } from 'lucide-react'
import { supabase, uploadImage, deleteImage } from '../lib/supabase'

const blank = (fields) => Object.fromEntries(fields.map(([k, type]) => [k, type === 'bool' ? false : type === 'number' ? 0 : '']))
const labelOf = (k) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())

function ImageField({ value, folder, onChange, onError }) {
  const [busy, setBusy] = useState(false)
  const pick = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    try { onChange(await uploadImage(file, folder)) } catch (err) { onError(err.message) }
    setBusy(false)
  }
  return (
    <span className="mt-1.5 flex items-center gap-3">
      {value && <img src={value} alt="" className="h-14 w-14 rounded-lg border border-line object-cover" />}
      <span className="flex-1 space-y-2">
        <input className="input" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="Image URL" />
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={pick} disabled={busy} className="text-xs text-muted" />
        {busy && <Loader2 size={15} className="animate-spin" />}
      </span>
    </span>
  )
}

export default function Editor({ table, config }) {
  const [rows, setRows] = useState(null)
  const [form, setForm] = useState(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const query = supabase.from(table).select('*')
    const { data, error } = await (config.single ? query : query.order('sort_order'))
    if (error) { setMessage(error.message); setRows([]); return }
    setRows(data)
    if (config.single && data[0]) setForm(data[0])
  }, [table, config])

  useEffect(() => { load() }, [load])

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    const values = Object.fromEntries(config.fields.map(([k, type]) => [k, type === 'number' ? Number(form[k]) || 0 : form[k] ?? '']))
    const { error } = form.id
      ? await supabase.from(table).update(values).eq('id', form.id).select().single()
      : await supabase.from(table).insert(values)
    setSaving(false)
    if (error) { setMessage(error.message); return }
    setMessage('Saved. Reload the site to see the change.')
    if (!config.single) setForm(null)
    load()
  }

  const remove = async (row) => {
    if (!window.confirm(`Delete "${row[config.title]}"?`)) return
    const { error } = await supabase.from(table).delete().eq('id', row.id)
    if (error) { setMessage(error.message); return }
    if (table === 'gallery') await deleteImage(row.image_url)
    setForm(null)
    load()
  }

  if (!rows) return <p role="status" className="text-muted">Loading…</p>

  return (
    <div>
      <p role="status" className="mb-3 min-h-5 text-sm text-accent">{message}</p>
      {!config.single && (
        <>
          <button type="button" className="btn-ghost mb-4" onClick={() => { setMessage(''); setForm(blank(config.fields)) }}><Plus size={15} /> Add</button>
          <ul className="card mb-6 divide-y divide-line">
            {rows.length === 0 && <li className="p-4 text-sm text-muted">Nothing here yet.</li>}
            {rows.map((row) => (
              <li key={row.id} className="flex items-center gap-2 px-4 py-2">
                <button type="button" className="flex-1 py-1 text-left text-sm hover:text-accent" onClick={() => { setMessage(''); setForm(row) }}>{row[config.title] || '(untitled)'}</button>
                <button type="button" className="icon-btn" aria-label={`Delete ${row[config.title]}`} onClick={() => remove(row)}><Trash2 size={15} /></button>
              </li>
            ))}
          </ul>
        </>
      )}
      {form && (
        <form onSubmit={save} className="card space-y-4 p-5">
          {config.fields.map(([k, type]) => (
            <label key={k} className={`block text-sm font-medium ${type === 'bool' ? 'flex items-center gap-2' : ''}`}>
              {type === 'bool' && <input type="checkbox" checked={!!form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.checked })} />}
              {labelOf(k)}{type === 'lines' && <span className="font-normal text-muted"> (one per line)</span>}
              {type === 'image' && <ImageField value={form[k]} folder={config.folder || 'profile'} onChange={(v) => setForm((f) => ({ ...f, [k]: v }))} onError={setMessage} />}
              {(type === 'area' || type === 'lines') && <textarea className="input mt-1.5" rows={4} value={form[k] || ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />}
              {(!type || type === 'number') && <input className="input mt-1.5" type={type || 'text'} value={form[k] ?? ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />}
            </label>
          ))}
          <div className="flex gap-2">
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
            {!config.single && <button type="button" className="btn-ghost" onClick={() => setForm(null)}>Cancel</button>}
          </div>
        </form>
      )}
    </div>
  )
}
