'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import ConfirmAction from '@/components/ConfirmAction'
import { deleteEvent } from '@/app/admin/actions'

export default function DeleteEventButton({ id }: { id: string }) {
  return (
    <ConfirmAction label="Delete event" ask="Delete this event?" yes="Delete" action={() => deleteEvent(id)} className="text-ink-dim hover:text-red transition-colors shrink-0 p-1">
      <HugeiconsIcon icon={Delete02Icon} size={15} />
    </ConfirmAction>
  )
}
