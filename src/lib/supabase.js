import { createClient } from '@supabase/supabase-js'

// Only the public (anon) key belongs in the browser. Writes are authorised by
// the signed-in user's session and row level security (supabase/*.sql).
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && anonKey ? createClient(url, anonKey) : null

export const BUCKET = 'portfolio-images'
const IMAGE_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }

export async function uploadImage(file, folder = 'general') {
  const ext = IMAGE_TYPES[file.type]
  if (!ext) throw new Error('Use a JPEG, PNG, WebP or GIF image')
  if (file.size > 5 * 1024 * 1024) throw new Error('Image must be 5 MB or smaller')
  const path = `${folder}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type })
  if (error) throw error
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

export async function deleteImage(imageUrl) {
  const marker = `/storage/v1/object/public/${BUCKET}/`
  const at = imageUrl?.indexOf(marker) ?? -1
  if (at === -1) return
  const { error } = await supabase.storage.from(BUCKET).remove([decodeURIComponent(imageUrl.slice(at + marker.length))])
  if (error) console.warn('Image file was not removed:', error.message)
}
