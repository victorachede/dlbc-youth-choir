import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/admin-auth'
import { approveMember, removeMember, setLeader, setRole } from '@/app/members/actions'
import ResetLink from '@/components/admin/ResetLink'
import ConfirmButton from '@/components/admin/ConfirmButton'

export const dynamic = 'force-dynamic'

type Row = { id: string; name: string; email: string; phone: string; branch: string; voice_part: string; status: string; is_leader: boolean; handle: string | null; role: string | null }

export default async function MembersPage() {
  await requireAdmin()
  const db = getDb()
  const rows = db ? ((await db`select id, name, email, phone, branch, voice_part, status, is_leader, handle, role from members order by (status = 'pending') desc, created_at desc`) as Row[]) : []
  const waiting = rows.filter((r) => r.status === 'pending').length

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display font-bold text-3xl text-ink">{waiting ? `${waiting} waiting for approval` : 'Members'}</h1>
        <p className="text-[13px] text-ink-muted mt-2">Only approve people you know are in the choir. Approved members can see the materials. Mark your leaders, and they can add their own role for the About page.</p>
      </div>
      <div className="flex flex-col gap-3">
        {rows.map((m) => (
          <div key={m.id} className="border border-border rounded-2xl p-5 bg-surface">
            <p className="font-display text-[17px] text-ink">{m.name}</p>
            <p className="text-[12px] text-ink-dim mt-0.5">{m.branch} · {m.voice_part} · {m.status === 'approved' ? 'Approved' : 'Waiting'}{m.is_leader ? ' · Leader' : ''}{m.handle ? ` · ${m.handle}` : ''}</p>
            <p className="text-[13px] text-ink-muted mt-2 break-all">{m.phone} · {m.email}</p>
            {m.is_leader && (
              <form action={setRole.bind(null, m.id)} className="flex gap-2 mt-4">
                <input key={m.role ?? ''} name="role" defaultValue={m.role ?? ''} placeholder="Role not added yet" className="flex-1 min-w-0 bg-surface border border-border rounded-full px-4 py-2 text-[16px] text-ink outline-none" />
                <button className="text-[13px] px-4 py-2 rounded-full border border-border text-ink">Save role</button>
              </form>
            )}
            <div className="flex flex-wrap gap-2 mt-4">
              {m.status === 'pending' && (
                <form action={approveMember.bind(null, m.id)}>
                  <button className="text-[13px] px-5 py-2 rounded-full bg-ink text-[#0A0C11]">Approve</button>
                </form>
              )}
              {m.status === 'approved' && (
                <form action={setLeader.bind(null, m.id, !m.is_leader)}>
                  <button className="text-[13px] px-5 py-2 rounded-full border border-border text-ink">{m.is_leader ? 'Not a leader' : 'Make leader'}</button>
                </form>
              )}
              <ResetLink kind="member" id={m.id} phone={m.phone} />
              <ConfirmButton ask={`Remove ${m.name}'s account?`} action={removeMember.bind(null, m.id)} />
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-[14px] text-ink-dim">No member accounts yet.</p>}
      </div>
    </div>
  )
}
