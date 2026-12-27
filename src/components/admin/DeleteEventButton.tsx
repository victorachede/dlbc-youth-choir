'use client'

import { useTransition } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import { deleteEvent } from '@/app/admin/actions'

export default function DeleteEventButton({ id }: { id: string }) {
  const [pending, start] = useTransition()
  return (
    <button
      aria-label="Delete event"
      disabled={pending}
      onClick={() => { if (confirm('Delete this event?')) start(() => deleteEvent(id)) }}
      className="text-ink-dim hover:text-red transition-colors disabled:opacity-50 shrink-0"
    >
      <HugeiconsIcon icon={Delete02Icon} size={15} />
    </button>
  )
}
