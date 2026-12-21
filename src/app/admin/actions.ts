'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getDb } from '@/lib/db'
import { isAdmin } from '@/lib/admin-auth'

export async function signIn(_prevState: { error: string } | undefined, formData: FormData) {
  const email = String(formData.get('email') ?? '')
  const password = String(formData.get('password') ?? '')

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: 'Incorrect email or password.' }
  }

  redirect('/admin')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/admin/login')
}

export async function uploadMaterial(_prevState: { error: string } | undefined, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not signed in.' }

  const title = String(formData.get('title') ?? '').trim()
  const category = String(formData.get('category') ?? '')
  const file = formData.get('file') as File | null

  if (!title || !file || file.size === 0) {
    return { error: 'A title and a file are required.' }
  }
  if (category !== 'audio' && category !== 'sheet_music') {
    return { error: 'Invalid category.' }
  }

  const ext = file.name.split('.').pop()
  const path = `${category}/${crypto.randomUUID()}${ext ? `.${ext}` : ''}`

  const { error: uploadError } = await supabase.storage
    .from('choir-materials')
    .upload(path, file, { contentType: file.type || undefined })

  if (uploadError) {
    return { error: `Upload failed: ${uploadError.message}` }
  }

  const { data: { publicUrl } } = supabase.storage.from('choir-materials').getPublicUrl(path)

  const { error: insertError } = await supabase.from('choir_materials').insert({
    title,
    category,
    file_path: path,
    file_url: publicUrl,
    uploaded_by: user.id,
  })

  if (insertError) {
    // Roll back the upload so a failed insert doesn't leave an orphaned file.
    await supabase.storage.from('choir-materials').remove([path])
    return { error: `Could not save material: ${insertError.message}` }
  }

  revalidatePath('/admin/materials')
  revalidatePath('/materials')
  return { error: '' }
}

export async function deleteMaterial(id: string, filePath: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase.storage.from('choir-materials').remove([filePath])
  await supabase.from('choir_materials').delete().eq('id', id)

  revalidatePath('/admin/materials')
  revalidatePath('/materials')
}

const STATUSES = ['new', 'contacted', 'accepted', 'declined']

export async function setApplicationStatus(id: string, status: string) {
  if (!(await isAdmin()) || !STATUSES.includes(status)) return
  const db = getDb()
  if (!db) return
  await db`update applications set status = ${status} where id = ${id}`
  revalidatePath('/admin')
}

export async function saveApplicationNote(id: string, note: string) {
  if (!(await isAdmin())) return
  const db = getDb()
  if (!db) return
  await db`update applications set note = ${note.trim().slice(0, 500) || null} where id = ${id}`
  revalidatePath('/admin')
}

export async function deleteApplication(id: string) {
  if (!(await isAdmin())) return
  const db = getDb()
  if (!db) return
  await db`delete from applications where id = ${id}`
  revalidatePath('/admin')
}

export async function addEvent(_prev: { error: string } | undefined, formData: FormData) {
  if (!(await isAdmin())) return { error: 'Not signed in.' }
  const name = String(formData.get('name') ?? '').trim().slice(0, 140)
  const location = String(formData.get('location') ?? '').trim().slice(0, 160)
  const when = String(formData.get('when') ?? '') // yyyy-mm-ddThh:mm, entered as Nigeria time
  if (!name || !location || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(when)) {
    return { error: 'Name, place and date/time are all required.' }
  }
  const db = getDb()
  if (!db) return { error: 'Database is not connected.' }
  await db`insert into events (name, location, starts_at) values (${name}, ${location}, ${when + ':00+01:00'})`
  revalidatePath('/admin/events')
  revalidatePath('/events')
  revalidatePath('/')
  return { error: '' }
}

export async function deleteEvent(id: string) {
  if (!(await isAdmin())) return
  const db = getDb()
  if (!db) return
  await db`delete from events where id = ${id}`
  revalidatePath('/admin/events')
  revalidatePath('/events')
  revalidatePath('/')
}
