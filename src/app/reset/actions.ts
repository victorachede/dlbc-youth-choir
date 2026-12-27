'use server'

import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { getDb } from '@/lib/db'
import { isAdmin, hashPassword, startSession } from '@/lib/admin-auth'
import { startMemberSession } from '@/lib/member-auth'
import { makeResetToken, readResetToken, type Kind } from '@/lib/reset-link'

/** A leader makes a one-time link and passes it on to the person who is locked out. */
export async function createResetLink(kind: Kind, id: string) {
  if (!(await isAdmin())) return null
  const token = await makeResetToken(kind, id)
  if (!token) return null
  const host = (await headers()).get('host')
  return `https://${host}/reset/${token}`
}

export async function setNewPassword(token: string, _prev: { error: string } | undefined, data: FormData) {
  const password = String(data.get('password') ?? '')
  if (password.length < 8) return { error: 'Use a password of at least 8 characters.' }
  const who = await readResetToken(token)
  const db = getDb()
  if (!who || !db) return { error: 'This link has expired or was already used. Ask for a new one.' }
  if (who.kind === 'admin') {
    await db`update admins set password_hash = ${hashPassword(password)} where id = ${who.id}`
    await startSession(who.id)
    redirect('/admin')
  }
  await db`update members set password_hash = ${hashPassword(password)} where id = ${who.id}`
  await startMemberSession(who.id)
  redirect('/members/me')
}
