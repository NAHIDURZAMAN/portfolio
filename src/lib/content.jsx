import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase'
import * as site from '../content/site'
import { projects } from '../content/projects'

// Database rows replace the built-in content only after supabase/migrate.sql has
// run (hero.content_version >= 2), so outdated rows can never leak onto the site.
export const CONTENT_VERSION = 2
const TABLES = ['skills', 'projects', 'experience', 'education', 'clubs', 'certifications', 'gallery']

const fallback = {
  profile: site.profile,
  skills: site.skills,
  projects,
  experience: site.experience,
  education: site.education,
  clubs: site.clubs,
  certifications: site.certifications,
  achievements: site.achievements,
  gallery: [],
}

const lines = (v) => (Array.isArray(v) ? v : String(v || '').split('\n')).map((s) => s.trim()).filter(Boolean)
const normalise = {
  projects: (p) => ({ ...p, contributions: lines(p.contributions), features: lines(p.features), architecture: lines(p.architecture), images: lines(p.images?.length ? p.images : p.image_url) }),
  experience: (e) => ({ ...e, points: lines(e.points) }),
}

async function loadRemote() {
  const hero = await supabase.from('hero').select('*').limit(1).maybeSingle()
  if (hero.error || !hero.data || (hero.data.content_version || 0) < CONTENT_VERSION) return null
  const results = await Promise.all(TABLES.map((t) => supabase.from(t).select('*').order('sort_order')))
  const out = { ...fallback, profile: { ...site.profile } }
  for (const [key, value] of Object.entries(hero.data)) {
    if (value !== null && value !== '') out.profile[key] = value
  }
  results.forEach((res, i) => {
    const key = TABLES[i]
    if (res.error) return
    if (key === 'certifications') {
      out.certifications = res.data.filter((r) => r.kind !== 'achievement')
      out.achievements = res.data.filter((r) => r.kind === 'achievement')
    } else {
      out[key] = res.data.map(normalise[key] || ((x) => x))
    }
  })
  return out
}

const ContentContext = createContext(fallback)

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => ({ ...fallback, projects: projects.map(normalise.projects) }))
  const [syncing, setSyncing] = useState(!!supabase)

  useEffect(() => {
    if (!supabase) return
    let active = true
    loadRemote()
      .then((remote) => { if (active && remote) setContent(remote) })
      .catch((e) => console.warn('Using built-in content:', e.message))
      .finally(() => { if (active) setSyncing(false) })
    return () => { active = false }
  }, [])

  return <ContentContext.Provider value={{ ...content, syncing }}>{children}</ContentContext.Provider>
}

export const useContent = () => useContext(ContentContext)
