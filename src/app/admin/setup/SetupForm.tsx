'use client'

import { useActionState } from 'react'
import { createFirstAdmin } from '../actions'

const input = 'w-full bg-surface border border-border rounded-sm px-4 py-3 text-[14px] text-ink outline-none focus:border-blue transition-colors'

export default function SetupForm() {
  const [state, action, pending] = useActionState(createFirstAdmin, undefined)
  return (
    <form action={action} className="flex flex-col gap-5 w-full max-w-sm">
      <input required name="code" placeholder="Setup code" autoComplete="off" className={input} />
      <input required type="email" name="email" placeholder="Your email" autoComplete="email" className={input} />
      <input required type="password" name="password" placeholder="Password (10+ characters)" autoComplete="new-password" className={input} />
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="bg-ink text-[#0A0C11] text-[13px] font-medium px-6 py-3.5 rounded-sm hover:brightness-90 disabled:opacity-60">
        {pending ? 'Creating...' : 'Create admin'}
      </button>
    </form>
  )
}
