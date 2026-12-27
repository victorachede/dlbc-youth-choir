import { getDb } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 })
  const db = getDb()
  if (!db) return new Response('Unavailable', { status: 503 })
  const rows = await db`select filename, content_type, data, url from materials where id = ${id}`
  const r = rows[0]
  if (!r) return new Response('Not found', { status: 404 })
  // Newer files live in storage; older ones are still in the database.
  if (r.url) return Response.redirect(String(r.url), 302)
  const raw = r.data as unknown
  const buf = typeof raw === 'string' ? Buffer.from(raw.replace(/^\\x/, ''), 'hex') : Buffer.from(raw as Uint8Array)
  const type = r.content_type === 'application/pdf' || String(r.content_type).startsWith('audio/') ? r.content_type : 'application/octet-stream'
  return new Response(new Uint8Array(buf), {
    headers: {
      'content-type': type,
      'content-disposition': `inline; filename="${String(r.filename).replace(/[^\w.\- ]/g, '_')}"`,
      'x-content-type-options': 'nosniff',
      'cache-control': 'public, max-age=3600',
    },
  })
}
