// api/upload.js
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

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  try {
    const { fileName, base64Data, contentType } = parseBody(req.body)
    if (!fileName || !base64Data) {
      return res.status(400).json({ error: 'fileName and base64Data are required' })
    }

    const safeBase64 = String(base64Data).includes(',')
      ? String(base64Data).split(',').pop()
      : String(base64Data)
    const buffer = Buffer.from(safeBase64, 'base64')
    const supabaseAdmin = getSupabaseAdmin()

    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET)
      .upload(fileName, buffer, { contentType: contentType || 'application/octet-stream', upsert: true })

    if (error) throw error

    const { data: urlData } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(fileName)
    return res.status(200).json({ publicUrl: urlData.publicUrl })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}