'use server'

import { randomBytes } from 'node:crypto'
import { head, del } from '@vercel/blob'
import { revalidatePath } from 'next/cache'
import { getDb } from '@/lib/db'
import { isAdmin } from '@/lib/admin-auth'
import { ART } from '@/lib/blog'

export type PostInput = {
  id?: string; title: string; blurb: string; body: string; tag: string; art: string
  photoUrl: string; writerName: string; writerRole: string; publish: boolean
}

export async function savePost(input: PostInput): Promise<{ error: string; slug?: string }> {
  const db = getDb()
  if (!(await isAdmin()) || !db) return { error: 'Not signed in.' }
  const title = input.title.trim().slice(0, 140)
  const writer = input.writerName.trim().slice(0, 60)
  const body = input.body.trim().slice(0, 30000)
  if (!title) return { error: 'Give the post a title.' }
  if (!writer) return { error: 'Add the writer’s name.' }
  if (input.publish && !body) return { error: 'Write something before publishing.' }
  if (!ART.includes(input.art)) return { error: 'Pick a drawing.' }
  // A photo must be one that reached our own storage.
  const photo = input.photoUrl ? await head(input.photoUrl).catch(() => null) : null
  if (input.photoUrl && !photo?.contentType.startsWith('image/')) return { error: 'That photo did not upload. Try again.' }
  const blurb = input.blurb.trim().slice(0, 220)
  const tag = input.tag.trim().slice(0, 30)
  const role = input.writerRole.trim().slice(0, 40)
  const url = photo?.url ?? null

  let slug: string
  if (input.id) {
    const before = (await db`select photo_url from posts where id = ${input.id}`)[0]
    const rows = await db`update posts set title = ${title}, blurb = ${blurb}, body = ${body}, tag = ${tag}, art = ${input.art}, photo_url = ${url},
      writer_name = ${writer}, writer_role = ${role}, published = ${input.publish},
      published_at = case when ${input.publish} then coalesce(published_at, now()) else published_at end
      where id = ${input.id} returning slug`
    if (!rows[0]) return { error: 'That post no longer exists.' }
    slug = rows[0].slug
    if (before?.photo_url && before.photo_url !== url) await del(before.photo_url).catch(() => {})
  } else {
    const words = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'post'
    slug = `${words}-${randomBytes(2).toString('hex')}`
    await db`insert into posts (slug, title, blurb, body, tag, art, photo_url, writer_name, writer_role, published, published_at)
      values (${slug}, ${title}, ${blurb}, ${body}, ${tag}, ${input.art}, ${url}, ${writer}, ${role}, ${input.publish}, ${input.publish ? new Date().toISOString() : null})`
  }
  revalidatePath('/admin/blog')
  return { error: '', slug }
}

export async function deletePost(id: string) {
  const db = getDb()
  if (!(await isAdmin()) || !db) return
  const rows = await db`delete from posts where id = ${id} returning photo_url`
  if (rows[0]?.photo_url) await del(rows[0].photo_url).catch(() => {})
  revalidatePath('/admin/blog')
}
