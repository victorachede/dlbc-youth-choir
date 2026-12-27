'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import ConfirmAction from '@/components/ConfirmAction'
import { removeAdmin } from '@/app/admin/actions'

export default function RemoveAdminButton({ id }: { id: string }) {
  return (
    <ConfirmAction label="Remove access" ask="Remove access?" yes="Remove" action={() => removeAdmin(id)} className="text-ink-dim hover:text-red transition-colors shrink-0 p-1">
      <HugeiconsIcon icon={Delete02Icon} size={15} />
    </ConfirmAction>
  )
}
