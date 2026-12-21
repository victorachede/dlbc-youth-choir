import { getDb } from '@/lib/db'
import AddAdminForm from '@/components/admin/AddAdminForm'
import RemoveAdminButton from '@/components/admin/RemoveAdminButton'

export const dynamic = 'force-dynamic'

export default async function TeamPage() {
  const db = getDb()
  const admins = db ? ((await db`select id, email from admins order by created_at asc`) as { id: string; email: string }[]) : []
  return (
    <div className="flex flex-col gap-10">
      <div>
        <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-2">Team</p>
        <h1 className="font-display font-bold text-3xl text-ink">Who can sign in</h1>
        <p className="text-[13px] text-ink-muted mt-2">Give choir leaders their own login. They get the same access as you.</p>
      </div>
      <AddAdminForm />
      <div className="flex flex-col gap-2">
        {admins.map((a) => (
          <div key={a.id} className="flex items-center gap-4 border border-border rounded-sm px-4 py-3 bg-surface">
            <p className="flex-1 text-[14px] text-ink truncate">{a.email}</p>
            {admins.length > 1 && <RemoveAdminButton id={a.id} />}
          </div>
        ))}
      </div>
    </div>
  )
}
