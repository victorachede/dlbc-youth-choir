import { getDb } from '@/lib/db'

export const dynamic = 'force-dynamic'

/** The newest audio uploaded in the dashboard, or nothing. */
export async function GET() {
  const db = getDb()
  if (!db) return Response.json({ song: null })
  try {
    const rows = (await db`select id, title from materials where category = 'audio' order by created_at desc limit 1`) as { id: string; title: string }[]
    return Response.json({ song: rows[0] ?? null })
  } catch {
    return Response.json({ song: null })
  }
}
