'use client'

import { useState, useTransition } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, CallIcon, Mail01Icon } from '@hugeicons/core-free-icons'
import { setApplicationStatus, saveApplicationNote, deleteApplication } from '@/app/admin/actions'
import type { Application } from '@/lib/db'

const STATUSES: Application['status'][] = ['new', 'contacted', 'accepted', 'declined']
const TONE: Record<string, string> = {
  new: 'bg-red text-white border-red',
  contacted: 'bg-blue text-[#0A0C11] border-blue',
  accepted: 'bg-emerald-400 text-[#0A0C11] border-emerald-400',
  declined: 'bg-transparent text-ink-dim border-border',
}

export default function ApplicationCard({ a }: { a: Application }) {
  const [pending, start] = useTransition()
  const [note, setNote] = useState(a.note ?? '')
  const [status, setStatus] = useState(a.status)
  const when = new Date(a.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Lagos' })

  return (
    <div className={`border border-border rounded-sm p-5 bg-surface ${pending ? 'opacity-70' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-display text-[17px] text-ink">{a.name}</p>
          <p className="text-[12px] text-ink-dim mt-0.5">{a.branch} · {a.voice_part} · {when}</p>
        </div>
        <button
          aria-label="Delete application"
          className="text-ink-dim hover:text-red transition-colors shrink-0"
          onClick={() => { if (confirm(`Delete ${a.name}'s application? This cannot be undone.`)) start(() => deleteApplication(a.id)) }}
        >
          <HugeiconsIcon icon={Delete02Icon} size={15} />
        </button>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[13px]">
        <a href={`tel:${a.phone}`} className="inline-flex items-center gap-1.5 text-blue"><HugeiconsIcon icon={CallIcon} size={12} /> {a.phone}</a>
        <a href={`https://wa.me/${a.phone.replace(/\D/g, '').replace(/^0/, '234')}`} target="_blank" rel="noreferrer" className="text-blue">WhatsApp</a>
        {a.email && <a href={`mailto:${a.email}`} className="inline-flex items-center gap-1.5 text-blue"><HugeiconsIcon icon={Mail01Icon} size={12} /> {a.email}</a>}
      </div>

      {(a.experience || a.message) && (
        <div className="mt-3 text-[13px] text-ink-muted leading-relaxed">
          {a.experience && <p><span className="text-ink-dim">Experience: </span>{a.experience}</p>}
          {a.message && <p className="mt-1"><span className="text-ink-dim">Why: </span>{a.message}</p>}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-4">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => { setStatus(s); start(() => setApplicationStatus(a.id, s)) }}
            className={`text-[11px] tracking-wide uppercase px-3 py-1.5 rounded-full border transition-colors ${
              status === s ? TONE[s] : 'border-border text-ink-muted hover:border-blue-dim'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={() => { if (note !== (a.note ?? '')) start(() => saveApplicationNote(a.id, note)) }}
        placeholder="Private note (e.g. called, coming Saturday)"
        className="mt-4 w-full bg-transparent border-b border-border focus:border-blue outline-none text-[13px] text-ink py-1.5 placeholder:text-ink-dim"
      />
    </div>
  )
}
