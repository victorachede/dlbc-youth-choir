'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getDb } from '@/lib/db'
import { isAdmin, hashPassword, verifyPassword, startSession, endSession } from '@/lib/admin-auth'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function signIn(_prev: { error: string } | undefined, formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const db = getDb()
  if (!db) return { error: 'The database is not connected.' }
  const rows = await db`select id, password_hash from admins where email = ${email}`
  await sleep(600) // slows down password guessing
  if (!rows[0] || !verifyPassword(password, rows[0].password_hash)) {
    return { error: 'Incorrect email or password.' }
  }
  await startSession(rows[0].id)
  redirect('/admin')
}

export async function signOut() {
  await endSession()
  redirect('/admin/login')
}

// One-time setup: only works while there are no admins AND the setup code matches.
export async function createFirstAdmin(_prev: { error: string } | undefined, formData: FormData) {
  const code = String(formData.get('code') ?? '')
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const expected = process.env.ADMIN_SETUP_CODE
  const db = getDb()
  if (!db || !expected) return { error: 'Setup is not available.' }
  await sleep(600)
  if (code !== expected) return { error: 'Wrong setup code.' }
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: 'Enter a valid email.' }
  if (password.length < 10) return { error: 'Use a password of at least 10 characters.' }
  const existing = await db`select 1 from admins limit 1`
  if (existing.length) return { error: 'An admin already exists. Sign in instead.' }
  const rows = await db`insert into admins (email, password_hash) values (${email}, ${hashPassword(password)}) returning id`
  await startSession(rows[0].id)
  redirect('/admin')
}

export async function addAdmin(_prev: { error: string } | undefined, formData: FormData) {
  if (!(await isAdmin())) return { error: 'Not signed in.' }
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: 'Enter a valid email.' }
  if (password.length < 10) return { error: 'Use a password of at least 10 characters.' }
  const db = getDb()
  if (!db) return { error: 'Database is not connected.' }
  try {
    await db`insert into admins (email, password_hash) values (${email}, ${hashPassword(password)})`
  } catch {
    return { error: 'That email already has access.' }
  }
  revalidatePath('/admin/team')
  return { error: '' }
}

export async function removeAdmin(id: string) {
  if (!(await isAdmin())) return
  const db = getDb()
  if (!db) return
  // Never remove the last admin.
  await db`delete from admins where id = ${id} and (select count(*) from admins) > 1`
  revalidatePath('/admin/team')
}

const MAX_FILE = 3 * 1024 * 1024

export async function uploadMaterial(_prev: { error: string } | undefined, formData: FormData) {
  if (!(await isAdmin())) return { error: 'Not signed in.' }
  const title = String(formData.get('title') ?? '').trim().slice(0, 160)
  const category = String(formData.get('category') ?? '')
  const file = formData.get('file') as File | null
  if (!title || !file || file.size === 0) return { error: 'A title and a file are required.' }
  if (category !== 'audio' && category !== 'sheet_music') return { error: 'Invalid category.' }
  if (file.size > MAX_FILE) return { error: 'File is too big. The limit is 3 MB (a short mp3 or a PDF).' }
  const db = getDb()
  if (!db) return { error: 'Database is not connected.' }
  const hex = Buffer.from(await file.arrayBuffer()).toString('hex')
  await db`insert into materials (title, category, filename, content_type, size, data)
           values (${title}, ${category}, ${file.name.slice(0, 200)}, ${file.type || 'application/octet-stream'}, ${file.size}, decode(${hex}, 'hex'))`
  revalidatePath('/admin/materials')
  revalidatePath('/materials')
  return { error: '' }
}

export async function deleteMaterial(id: string) {
  if (!(await isAdmin())) return
  const db = getDb()
  if (!db) return
  await db`delete from materials where id = ${id}`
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
