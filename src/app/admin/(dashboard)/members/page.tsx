import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/admin-auth'
import { approveMember, removeMember } from '@/app/members/actions'
import ConfirmButton from '@/components/admin/ConfirmButton'

export const dynamic = 'force-dynamic'

type Row = { id: string; name: string; email: string; phone: string; branch: string; voice_part: string; status: string }

export default async function MembersPage() {
  await requireAdmin()
  const db = getDb()
  const rows = db ? ((await db`select id, name, email, phone, branch, voice_part, status from members order by (status = 'pending') desc, created_at desc`) as Row[]) : []
  const waiting = rows.filter((r) => r.status === 'pending').length

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display font-bold text-3xl text-ink">{waiting ? `${waiting} waiting for approval` : 'Members'}</h1>
        <p className="text-[13px] text-ink-muted mt-2">Only approve people you know are in the choir. Approved members can see the materials.</p>
      </div>
      <div className="flex flex-col gap-3">
        {rows.map((m) => (
          <div key={m.id} className="border border-border rounded-2xl p-5 bg-surface">
            <p className="font-display text-[17px] text-ink">{m.name}</p>
            <p className="text-[12px] text-ink-dim mt-0.5">{m.branch} · {m.voice_part} · {m.status === 'approved' ? 'Approved' : 'Waiting'}</p>
            <p className="text-[13px] text-ink-muted mt-2 break-all">{m.phone} · {m.email}</p>
            <div className="flex gap-2 mt-4">
              {m.status === 'pending' && (
                <form action={approveMember.bind(null, m.id)}>
                  <button className="text-[13px] px-5 py-2 rounded-full bg-ink text-[#0A0C11]">Approve</button>
                </form>
              )}
              <ConfirmButton ask={`Remove ${m.name}'s account?`} action={removeMember.bind(null, m.id)} />
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-[14px] text-ink-dim">No member accounts yet.</p>}
      </div>
    </div>
  )
}
