import { useState } from 'react'
import { LogOut } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import { useMeta } from '../hooks/useMeta'
import { TABLES } from './schema'
import Editor from './Editor'
import Messages from './Messages'

function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try { await login(email, password) } catch (err) { setError(err.message) }
    setBusy(false)
  }
  return (
    <form onSubmit={submit} className="card mx-auto max-w-sm space-y-4 p-6">
      <h1 className="text-xl font-bold">Admin sign in</h1>
      <label className="block text-sm font-medium">Email
        <input className="input mt-1.5" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="block text-sm font-medium">Password
        <input className="input mt-1.5" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}

export default function Admin() {
  const { loading, user, isAdmin, logout } = useAuth()
  const [tab, setTab] = useState('projects')
  useMeta('Admin | Nahidur Zaman', 'Content management.', { path: '/admin', noindex: true })

  let body
  if (!supabase) body = <div className="card mx-auto max-w-lg p-6"><h1 className="text-xl font-bold">Admin unavailable</h1><p className="mt-2 text-muted">Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then rebuild.</p></div>
  else if (loading) body = <p role="status" className="text-center text-muted">Checking your session…</p>
  else if (!user) body = <Login />
  else if (!isAdmin) {
    body = (
      <div className="card mx-auto max-w-lg space-y-4 p-6">
        <p className="text-muted">This account is not an administrator. See supabase/migrate.sql for how to grant access.</p>
        <button type="button" className="btn-ghost" onClick={logout}>Sign out</button>
      </div>
    )
  } else {
    const tabs = [...Object.entries(TABLES).map(([k, v]) => [k, v.label]), ['messages', 'Messages']]
    body = (
      <>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Manage content</h1>
          <button type="button" className="btn-ghost" onClick={logout}><LogOut size={15} /> Sign out</button>
        </div>
        <div role="group" aria-label="Content type" className="mb-6 flex flex-wrap gap-2">
          {tabs.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}
              className={`rounded-full border px-3.5 py-1.5 text-sm ${tab === k ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted hover:text-accent'}`}>{label}</button>
          ))}
        </div>
        {tab === 'messages' ? <Messages /> : <Editor key={tab} table={tab} config={TABLES[tab]} />}
      </>
    )
  }
  return <div className="container-x max-w-3xl py-14">{body}</div>
}
