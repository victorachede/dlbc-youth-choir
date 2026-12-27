'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { getDb } from '@/lib/db'
import { hashPassword, verifyPassword, isAdmin } from '@/lib/admin-auth'
import { startMemberSession, endMemberSession, currentMember } from '@/lib/member-auth'
import { BRANCHES, VOICES } from '@/lib/choir'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
type State = { error: string } | undefined

export async function memberSignUp(_prev: State, data: FormData): Promise<State> {
  const get = (k: string) => String(data.get(k) ?? '').trim()
  if (get('website')) return { error: 'Something went wrong.' } // hidden field only bots fill
  const name = get('name').slice(0, 120)
  const email = get('email').toLowerCase().slice(0, 160)
  const phone = get('phone').slice(0, 40)
  const branch = get('branch')
  const voice = get('voicePart')
  const password = String(data.get('password') ?? '')
  if (!name || !phone) return { error: 'Please enter your name and phone number.' }
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: 'Enter a valid email.' }
  if (!BRANCHES.includes(branch) || !VOICES.includes(voice)) return { error: 'Pick your branch and voice part.' }
  if (password.length < 8) return { error: 'Use a password of at least 8 characters.' }
  const db = getDb()
  if (!db) return { error: 'Sign-up is not available right now.' }
  await sleep(600)
  // A ceiling on unapproved accounts, so the list cannot be flooded.
  const waiting = await db`select count(*)::int as n from members where status = 'pending'`
  if (waiting[0].n >= 300) return { error: 'Sign-up is paused. Please speak to a choir leader.' }
  const rows = await db`insert into members (name, email, phone, branch, voice_part, password_hash)
    values (${name}, ${email}, ${phone}, ${branch}, ${voice}, ${hashPassword(password)})
    on conflict (email) do nothing returning id`
  if (!rows[0]) return { error: 'That email already has an account. Sign in instead.' }
  await startMemberSession(rows[0].id)
  redirect('/materials')
}

export async function memberSignIn(_prev: State, data: FormData): Promise<State> {
  const email = String(data.get('email') ?? '').trim().toLowerCase()
  const password = String(data.get('password') ?? '')
  const db = getDb()
  if (!db) return { error: 'Sign-in is not available right now.' }
  const rows = await db`select id, password_hash from members where email = ${email}`
  await sleep(600) // slows down password guessing
  if (!rows[0] || !verifyPassword(password, rows[0].password_hash)) return { error: 'Incorrect email or password.' }
  await startMemberSession(rows[0].id)
  redirect('/materials')
}

export async function memberSignOut() {
  await endMemberSession()
  redirect('/')
}

/** A marked leader writes their own entry for the About page. Only ever their own row. */
export async function saveProfile(_prev: State, data: FormData): Promise<State> {
  const me = await currentMember()
  const db = getDb()
  if (!me || !db || me.status !== 'approved' || !me.is_leader) return { error: 'Only choir leaders can do this.' }
  const handle = String(data.get('handle') ?? '').trim().replace(/^@+/, '').replace(/\s+/g, '').slice(0, 30)
  const role = String(data.get('role') ?? '').trim().slice(0, 60)
  if (!role) return { error: 'Add your role.' }
  await db`update members set handle = ${handle ? '@' + handle : null}, role = ${role} where id = ${me.id}`
  revalidatePath('/about')
  return { error: '' }
}

function refreshMembers() {
  revalidatePath('/admin/members')
  revalidatePath('/about')
}

export async function setLeader(id: string, leader: boolean) {
  const db = getDb()
  if (!(await isAdmin()) || !db) return
  await db`update members set is_leader = ${leader} where id = ${id}`
  refreshMembers()
}

/** For putting right what a leader typed. An empty role takes them off the About page. */
export async function setRole(id: string, data: FormData) {
  const db = getDb()
  if (!(await isAdmin()) || !db) return
  const role = String(data.get('role') ?? '').trim().slice(0, 60)
  await db`update members set role = ${role || null} where id = ${id}`
  refreshMembers()
}

export async function approveMember(id: string) {
  const db = getDb()
  if (!(await isAdmin()) || !db) return
  await db`update members set status = 'approved' where id = ${id}`
  revalidatePath('/admin/members')
}

export async function removeMember(id: string) {
  const db = getDb()
  if (!(await isAdmin()) || !db) return
  await db`delete from members where id = ${id}`
  refreshMembers()
}
