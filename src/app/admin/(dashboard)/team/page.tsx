import { getDb } from '@/lib/db'
import AddAdminForm from '@/components/admin/AddAdminForm'
import ResetLink from '@/components/admin/ResetLink'
import RemoveAdminButton from '@/components/admin/RemoveAdminButton'

export const dynamic = 'force-dynamic'

export default async function TeamPage() {
  const db = getDb()
  const admins = db ? ((await db`select id, email from admins order by created_at asc`) as { id: string; email: string }[]) : []
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="font-display font-bold text-3xl text-ink">Who can sign in</h1>
        <p className="text-[13px] text-ink-muted mt-2">Give choir leaders their own login. They get the same access as you. To change a password, tap Change password and open the link.</p>
      </div>
      <AddAdminForm />
      <div className="flex flex-col gap-2">
        {admins.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center gap-3 border border-border rounded-2xl px-4 py-3 bg-surface">
            <p className="flex-1 text-[14px] text-ink truncate">{a.email}</p>
            <ResetLink kind="admin" id={a.id} label="Change password" />
            {admins.length > 1 && <RemoveAdminButton id={a.id} />}
          </div>
        ))}
      </div>
    </div>
  )
}
