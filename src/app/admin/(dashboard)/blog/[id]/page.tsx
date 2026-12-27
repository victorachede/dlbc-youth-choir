import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/admin-auth'
import { getDb } from '@/lib/db'
import type { Post } from '@/lib/blog'
import PostEditor from '@/components/admin/PostEditor'

export const dynamic = 'force-dynamic'

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const db = getDb()
  if (!db || !/^[0-9a-f-]{36}$/i.test(id)) notFound()
  const rows = (await db`select * from posts where id = ${id}`) as Post[]
  if (!rows[0]) notFound()
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display font-bold text-3xl text-ink">Edit post</h1>
      <PostEditor post={rows[0]} />
    </div>
  )
}
