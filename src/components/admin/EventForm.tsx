'use client'

import { useActionState, useState, useEffect } from 'react'
import { addEvent } from '@/app/admin/actions'
import DateTimePicker from './DateTimePicker'

export default function EventForm() {
  const [state, action, pending] = useActionState(addEvent, undefined)
  // Held here so a refused form keeps what was typed.
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [round, setRound] = useState(0)
  useEffect(() => { if (state && !state.error) { setName(''); setLocation(''); setRound((r) => r + 1) } }, [state])
  const input = 'w-full bg-surface border border-border rounded-2xl px-4 py-3.5 text-[16px] text-ink outline-none focus:border-blue transition-colors'
  return (
    <form action={action} noValidate className="flex flex-col gap-4 border border-border rounded-2xl p-6 bg-surface">
      <input name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Event name" className={input} />
      <input name="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Place" className={input} />
      <div>
        <p className="text-[12px] text-ink-muted mb-1.5">Date and time (Nigeria time)</p>
        {/* A form is cleared after it is sent; a new key starts the picker again only when the event was saved. */}
        <DateTimePicker key={round} name="when" />
      </div>
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="bg-ink text-[#0A0C11] text-[13px] font-medium px-6 py-3.5 rounded-full hover:brightness-90 disabled:opacity-60">
        {pending ? 'Adding...' : 'Add event'}
      </button>
    </form>
  )
}
