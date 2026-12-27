'use client'

import { useActionState, useState } from 'react'
import { saveProfile } from '@/app/members/actions'
import { primary } from '@/components/Page'

const SUGGESTED = ['Secretary', 'Treasurer', 'Soprano Leader', 'Alto Leader', 'Tenor Leader', 'Bass Leader', 'Instrumentalist', 'Organising Secretary']
const field = 'w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-[16px] text-white placeholder:text-white/35 outline-none focus:border-white/40'

export default function ProfileForm({ handle, role }: { handle: string; role: string }) {
  const [state, action, busy] = useActionState(saveProfile, undefined)
  const [picked, setPicked] = useState(role)
  const [name, setName] = useState(handle)
  return (
    <form noValidate action={action} className="flex flex-col gap-4">
      <label className="block">
        <span className="block text-[13px] text-white/60 mb-2">Your @username</span>
        <input name="handle" value={name} onChange={(e) => setName(e.target.value)} autoCapitalize="none" placeholder="@victor" className={field} />
      </label>
      <label className="block">
        <span className="block text-[13px] text-white/60 mb-2">Your role in the choir</span>
        <input name="role" value={picked} onChange={(e) => setPicked(e.target.value)} placeholder="Type it, or pick one below" className={field} />
      </label>
      <div className="flex flex-wrap gap-2">
        {SUGGESTED.map((r) => (
          <button key={r} type="button" onClick={() => setPicked(r)} className={`rounded-full px-3.5 py-2 text-[13px] border ${picked === r ? 'bg-ink border-ink text-[#0A0C11]' : 'border-white/10 text-white/70'}`}>{r}</button>
        ))}
      </div>
      {state?.error && <p className="text-[14px] text-red">{state.error}</p>}
      {state && !state.error && <p className="text-[14px] text-white/70">Saved. You&apos;ll show on the About page within a minute.</p>}
      <button disabled={busy} className={`${primary} disabled:opacity-60`}>{busy ? 'Saving...' : 'Save'}</button>
    </form>
  )
}
