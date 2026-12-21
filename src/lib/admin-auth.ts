import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

const COOKIE = 'choir_admin'
const MAX_AGE = 60 * 60 * 24 * 14 // 14 days

function secret() {
  const s = process.env.AUTH_SECRET
  if (!s || s.length < 16) throw new Error('AUTH_SECRET is not set')
  return s
}

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('hex')

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex')
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(':')
  if (!salt || !hash) return false
  const a = Buffer.from(hash, 'hex')
  const b = scryptSync(password, salt, 64)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function startSession(adminId: string) {
  const exp = Date.now() + MAX_AGE * 1000
  const payload = `${adminId}.${exp}`
  const jar = await cookies()
  jar.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: MAX_AGE,
  })
}

export async function endSession() {
  const jar = await cookies()
  jar.delete(COOKIE)
}

// Returns the admin id if the cookie is valid and unexpired.
export async function currentAdminId(): Promise<string | null> {
  const jar = await cookies()
  const v = jar.get(COOKIE)?.value
  if (!v) return null
  const [id, exp, sig] = v.split('.')
  if (!id || !exp || !sig) return null
  const expected = sign(`${id}.${exp}`)
  const a = Buffer.from(sig), b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  if (Number(exp) < Date.now()) return null
  return id
}

export async function isAdmin() {
  try { return (await currentAdminId()) !== null } catch { return false }
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login')
}
