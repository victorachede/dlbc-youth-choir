import { cookies } from 'next/headers'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { getDb } from '@/lib/db'
import { isAdmin } from '@/lib/admin-auth'

const COOKIE = 'choir_member'
const MAX_AGE = 60 * 60 * 24 * 30

export type Member = { id: string; name: string; status: 'pending' | 'approved'; is_leader: boolean; handle: string | null; role: string | null }

// "member." in the signed text keeps a member's cookie from ever passing as an admin's.
function sign(payload: string) {
  const s = process.env.AUTH_SECRET
  if (!s || s.length < 16) throw new Error('AUTH_SECRET is not set')
  return createHmac('sha256', s).update(`member.${payload}`).digest('hex')
}

export async function startMemberSession(id: string) {
  const payload = `${id}.${Date.now() + MAX_AGE * 1000}`
  const jar = await cookies()
  jar.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: MAX_AGE,
  })
}

export async function endMemberSession() {
  (await cookies()).delete(COOKIE)
}

/** Read from the database each time, so approving or removing someone takes effect at once. */
export async function currentMember(): Promise<Member | null> {
  const value = (await cookies()).get(COOKIE)?.value
  const db = getDb()
  if (!value || !db) return null
  try {
    const [id, exp, sig] = value.split('.')
    if (!id || !exp || !sig || Number(exp) < Date.now()) return null
    const a = Buffer.from(sig), b = Buffer.from(sign(`${id}.${exp}`))
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null
    const rows = (await db`select id, name, status, is_leader, handle, role from members where id = ${id}`) as Member[]
    return rows[0] ?? null
  } catch {
    return null
  }
}

/** Members' files are for approved members, and for the leaders who run the dashboard. */
export async function canSeeMaterials() {
  return (await isAdmin()) || (await currentMember())?.status === 'approved'
}
