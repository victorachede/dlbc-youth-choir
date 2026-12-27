import Link from 'next/link'
import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/admin-auth'
import { postDate, type Post } from '@/lib/blog'
import ConfirmAction from '@/components/ConfirmAction'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import { deletePost } from './actions'

export const dynamic = 'force-dynamic'

export default async function AdminBlogPage() {
  await requireAdmin()
  const db = getDb()
  const posts = db ? ((await db`select * from posts order by created_at desc`) as Post[]) : []
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display font-bold text-3xl text-ink">Blog</h1>
        <Link href="/admin/blog/new" className="rounded-full bg-ink text-[#0A0C11] text-[14px] px-5 py-2.5">Write a post</Link>
      </div>
      <div className="flex flex-col gap-2">
        {posts.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-3 border border-border rounded-2xl px-4 py-3 bg-surface">
            <Link href={`/admin/blog/${p.id}`} className="flex-1 min-w-[180px]">
              <p className="text-[15px] text-ink truncate">{p.title}</p>
              <p className="text-[12px] text-ink-dim">{p.writer_name} · {p.published && p.published_at ? `Published ${postDate(p.published_at)}` : 'Draft'}</p>
            </Link>
            <Link href={`/blog/${p.slug}`} className="text-[13px] text-blue">View</Link>
            <ConfirmAction label="Delete post" ask="Delete this post?" yes="Delete" action={deletePost.bind(null, p.id)} className="text-ink-dim hover:text-red p-1">
              <HugeiconsIcon icon={Delete02Icon} size={15} />
            </ConfirmAction>
          </div>
        ))}
        {posts.length === 0 && <p className="text-[14px] text-ink-dim">No posts yet.</p>}
      </div>
    </div>
  )
}
