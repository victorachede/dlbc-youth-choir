'use client'

import { useActionState, useRef, useEffect } from 'react'
import { addEvent } from '@/app/admin/actions'

export default function EventForm() {
  const [state, action, pending] = useActionState(addEvent, undefined)
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => { if (state && !state.error) ref.current?.reset() }, [state])
  const input = 'w-full bg-surface border border-border rounded-2xl px-4 py-3.5 text-[16px] text-ink outline-none focus:border-blue transition-colors'
  return (
    <form ref={ref} action={action} className="flex flex-col gap-4 border border-border rounded-2xl p-6 bg-surface">
      <input name="name" required placeholder="Event name (e.g. Youth Convention Choir Night)" className={input} />
      <input name="location" required placeholder="Place (e.g. DLBC Makurdi Main Auditorium)" className={input} />
      <div>
        <label className="block text-[12px] text-ink-muted mb-1.5">Date and time (Nigeria time)</label>
        <input name="when" type="datetime-local" required className={`${input} [color-scheme:dark]`} />
      </div>
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="bg-ink text-[#0A0C11] text-[13px] font-medium px-6 py-3.5 rounded-full hover:brightness-90 disabled:opacity-60">
        {pending ? 'Adding...' : 'Add event'}
      </button>
    </form>
  )
}
