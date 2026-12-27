import { requireAdmin } from '@/lib/admin-auth'
import PostEditor from '@/components/admin/PostEditor'

export default async function NewPostPage() {
  await requireAdmin()
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display font-bold text-3xl text-ink">New post</h1>
      <PostEditor />
    </div>
  )
}
