import { getDb } from '@/lib/db'
import { canSeeMaterials } from '@/lib/member-auth'

export const dynamic = 'force-dynamic'

/** The newest audio uploaded in the dashboard, for people allowed to hear it. */
export async function GET() {
  const db = getDb()
  if (!db || !(await canSeeMaterials())) return Response.json({ song: null })
  try {
    const rows = (await db`select id, title from materials where category = 'audio' order by created_at desc limit 1`) as { id: string; title: string }[]
    return Response.json({ song: rows[0] ?? null })
  } catch {
    return Response.json({ song: null })
  }
}
