import { createHmac, timingSafeEqual } from 'node:crypto'
import { getDb } from '@/lib/db'

export type Kind = 'member' | 'admin'
const DAY = 24 * 60 * 60 * 1000

// The current password hash is part of what's signed, so a link dies the moment it has been used.
function sign(kind: Kind, id: string, exp: string, hash: string) {
  const s = process.env.AUTH_SECRET
  if (!s || s.length < 16) throw new Error('AUTH_SECRET is not set')
  return createHmac('sha256', s).update(`reset.${kind}.${id}.${exp}.${hash}`).digest('hex')
}

async function find(kind: Kind, id: string) {
  const db = getDb()
  if (!db) return null
  const rows = kind === 'admin'
    ? await db`select email as who, password_hash from admins where id = ${id}`
    : await db`select name as who, password_hash from members where id = ${id}`
  return (rows[0] as { who: string; password_hash: string } | undefined) ?? null
}

export async function makeResetToken(kind: Kind, id: string) {
  const row = await find(kind, id)
  if (!row) return null
  const exp = String(Date.now() + DAY)
  return `${kind}.${id}.${exp}.${sign(kind, id, exp, row.password_hash)}`
}

export async function readResetToken(token: string) {
  try {
    const [kind, id, exp, sig] = token.split('.')
    if ((kind !== 'member' && kind !== 'admin') || !id || !sig || !(Number(exp) > Date.now())) return null
    const row = await find(kind, id)
    if (!row) return null
    const a = Buffer.from(sig), b = Buffer.from(sign(kind, id, exp, row.password_hash))
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null
    return { kind: kind as Kind, id, who: row.who }
  } catch {
    return null
  }
}
