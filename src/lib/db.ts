import { neon } from '@neondatabase/serverless'

// Choir database (Neon). Returns null when DATABASE_URL isn't set so pages
// can show a friendly message instead of crashing.
export function getDb() {
  const url = process.env.DATABASE_URL
  return url ? neon(url) : null
}

export type Application = {
  id: string
  name: string
  phone: string
  email: string | null
  branch: string
  voice_part: string
  experience: string | null
  message: string | null
  status: 'new' | 'contacted' | 'accepted' | 'declined'
  note: string | null
  created_at: string
}

export type ChoirEvent = {
  id: string
  name: string
  location: string
  starts_at: string
}

export async function getUpcomingEvents(limit = 20): Promise<ChoirEvent[]> {
  const db = getDb()
  if (!db) return []
  try {
    const rows = await db`select id, name, location, starts_at from events where starts_at >= now() - interval '3 hours' order by starts_at asc limit ${limit}`
    return rows as ChoirEvent[]
  } catch {
    return []
  }
}

const TZ = 'Africa/Lagos'
export function eventParts(iso: string) {
  const d = new Date(iso)
  return {
    day: new Intl.DateTimeFormat('en-GB', { day: '2-digit', timeZone: TZ }).format(d),
    month: new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: TZ }).format(d),
    time: new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TZ }).format(d).toUpperCase(),
  }
}
