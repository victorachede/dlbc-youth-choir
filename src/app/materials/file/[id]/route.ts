import { getDb } from '@/lib/db'
import { canSeeMaterials } from '@/lib/member-auth'

export const dynamic = 'force-dynamic'

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await canSeeMaterials())) return new Response('Sign in as an approved member to open this file.', { status: 401 })
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 })
  const db = getDb()
  if (!db) return new Response('Unavailable', { status: 503 })
  const rows = await db`select filename, content_type, data, url from materials where id = ${id}`
  const r = rows[0]
  if (!r) return new Response('Not found', { status: 404 })
  const type = r.content_type === 'application/pdf' || String(r.content_type).startsWith('audio/') ? r.content_type : 'application/octet-stream'
  const headers = new Headers({
    'content-type': type,
    'content-disposition': `inline; filename="${String(r.filename).replace(/[^\w.\- ]/g, '_')}"`,
    'x-content-type-options': 'nosniff',
    'cache-control': 'private, no-store',
  })

  // Files in storage are passed through, so their address is never shown to anyone. Range lets audio be skipped about.
  if (r.url) {
    const range = req.headers.get('range')
    const stored = await fetch(String(r.url), { headers: range ? { range } : {}, cache: 'no-store' })
    if (!stored.ok) return new Response('Unavailable', { status: 502 })
    for (const name of ['content-length', 'content-range', 'accept-ranges']) {
      const v = stored.headers.get(name)
      if (v) headers.set(name, v)
    }
    return new Response(stored.body, { status: stored.status, headers })
  }

  // Older files are still in the database.
  const raw = r.data as unknown
  const buf = typeof raw === 'string' ? Buffer.from(raw.replace(/^\\x/, ''), 'hex') : Buffer.from(raw as Uint8Array)
  return new Response(new Uint8Array(buf), { headers })
}
