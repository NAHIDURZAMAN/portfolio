import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || process.env.VITE_SUPABASE_SERVICE_KEY
const BUCKET = 'portfolio-images'

function getSupabaseAdmin() {
  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Missing SUPABASE_URL/SUPABASE_SERVICE_KEY in server environment')
  }
  return createClient(supabaseUrl, supabaseServiceKey)
}

function parseBody(body) {
  if (!body) return {}
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch {
      return {}
    }
  }
  return body
}

function extractStoragePath(url) {
  const marker = `/storage/v1/object/public/${BUCKET}/`
  const idx = url.indexOf(marker)
  if (idx === -1) return null
  return decodeURIComponent(url.slice(idx + marker.length))
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  try {
    const { url } = parseBody(req.body)
    if (!url) return res.status(400).json({ error: 'url is required' })

    const path = extractStoragePath(String(url))
    if (!path) return res.status(400).json({ error: 'Invalid storage URL' })

    const supabaseAdmin = getSupabaseAdmin()
    const { error } = await supabaseAdmin.storage.from(BUCKET).remove([path])

    if (error) throw error

    return res.status(200).json({ ok: true })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}