import { getDb } from '@/lib/db'
import { isAdmin } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

const esc = (v: unknown) => {
  let s = String(v ?? '')
  // Stop spreadsheet formula injection from applicant-typed text.
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s
  return `"${s.replace(/"/g, '""')}"`
}

export async function GET() {
  if (!(await isAdmin())) return new Response('Not signed in', { status: 401 })
  const db = getDb()
  if (!db) return new Response('No database', { status: 503 })
  const rows = await db`select * from applications order by created_at desc`
  const head = ['Name', 'Phone', 'Email', 'Branch', 'Voice part', 'Experience', 'Why', 'Status', 'Note', 'Applied']
  const lines = rows.map((r) => [r.name, r.phone, r.email, r.branch, r.voice_part, r.experience, r.message, r.status, r.note, new Date(r.created_at).toISOString()].map(esc).join(','))
  return new Response([head.join(','), ...lines].join('\n'), {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="choir-applications.csv"' },
  })
}
