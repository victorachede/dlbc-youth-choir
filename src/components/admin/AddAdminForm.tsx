'use client'

import { useActionState, useEffect, useRef } from 'react'
import { addAdmin } from '@/app/admin/actions'

const input = 'w-full bg-surface border border-border rounded-sm px-4 py-2.5 text-[14px] text-ink outline-none focus:border-blue transition-colors'

export default function AddAdminForm() {
  const [state, action, pending] = useActionState(addAdmin, undefined)
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => { if (state && !state.error) ref.current?.reset() }, [state])
  return (
    <form ref={ref} action={action} className="flex flex-col gap-4 border border-border rounded-sm p-6 bg-surface">
      <input required type="email" name="email" placeholder="Leader's email" className={input} />
      <input required type="password" name="password" placeholder="Password (10+ characters)" autoComplete="new-password" className={input} />
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="bg-ink text-[#0A0C11] text-[13px] font-medium px-6 py-3 rounded-sm hover:brightness-90 disabled:opacity-60">
        {pending ? 'Adding...' : 'Add person'}
      </button>
    </form>
  )
}
