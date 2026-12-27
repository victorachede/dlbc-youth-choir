'use client'

import { ReactNode, useState, useTransition } from 'react'

/** A button that asks before it does anything, in the page itself. */
export default function ConfirmAction({ label, ask, yes, action, className, children }: {
  label: string; ask: string; yes: string; action: () => Promise<unknown>; className: string; children: ReactNode
}) {
  const [asking, setAsking] = useState(false)
  const [pending, start] = useTransition()

  if (!asking) {
    return <button type="button" aria-label={label} onClick={() => setAsking(true)} className={className}>{children}</button>
  }
  return (
    <div role="group" aria-label={ask} className="flex flex-wrap items-center justify-end gap-2">
      <span className="text-[13px] text-ink">{ask}</span>
      <button type="button" disabled={pending} onClick={() => start(async () => { await action(); setAsking(false) })} className="text-[13px] px-4 py-2 rounded-full bg-red text-white disabled:opacity-60">
        {pending ? 'Working...' : yes}
      </button>
      <button type="button" disabled={pending} onClick={() => setAsking(false)} className="text-[13px] px-4 py-2 rounded-full border border-border text-ink-muted">Cancel</button>
    </div>
  )
}
