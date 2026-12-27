'use client'

import ConfirmAction from '@/components/ConfirmAction'

export default function ConfirmButton({ ask, action }: { ask: string; action: () => Promise<void> }) {
  return (
    <ConfirmAction label="Remove" ask={ask} yes="Remove" action={action} className="text-[13px] px-5 py-2 rounded-full border border-border text-ink-muted hover:text-red">
      Remove
    </ConfirmAction>
  )
}
