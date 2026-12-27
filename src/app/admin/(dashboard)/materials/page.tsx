import { getDb } from '@/lib/db'
import UploadForm from '@/components/admin/UploadForm'
import DeleteButton from '@/components/admin/DeleteButton'
import { HugeiconsIcon } from '@hugeicons/react'
import { FileMusicIcon, File02Icon } from '@hugeicons/core-free-icons'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const db = getDb()
  const materials = db
    ? ((await db`select id, title, category, created_at from materials order by created_at desc`) as { id: string; title: string; category: string }[])
    : []

  return (
    <div className="flex flex-col gap-10">
      <div>
        <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-2">Materials</p>
        <h1 className="font-display font-semibold text-2xl text-ink">Upload New Material</h1>
      </div>

      <UploadForm />

      <div>
        <h2 className="font-display text-[15px] text-ink mb-4">
          {materials.length ?? 0} Material{materials.length === 1 ? '' : 's'}
        </h2>
        <div className="flex flex-col gap-2">
          {materials.map((m) => (
            <div key={m.id} className="flex items-center gap-4 border border-border rounded-sm px-4 py-3 bg-surface">
              <div className="w-9 h-9 rounded-full border border-blue/30 flex items-center justify-center shrink-0">
                {m.category === 'audio' ? (
                  <HugeiconsIcon icon={FileMusicIcon} size={14} className="text-blue" />
                ) : (
                  <HugeiconsIcon icon={File02Icon} size={14} className="text-blue" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] text-ink truncate">{m.title}</p>
                <p className="text-[11px] text-ink-dim">{m.category === 'audio' ? 'Audio Track' : 'Sheet Music'}</p>
              </div>
              <DeleteButton id={m.id} />
            </div>
          ))}
          {materials.length === 0 && (
            <p className="text-[13px] text-ink-dim">No materials uploaded yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
