'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import ConfirmAction from '@/components/ConfirmAction'
import { deleteMaterial } from '@/app/admin/actions'

export default function DeleteButton({ id }: { id: string }) {
  return (
    <ConfirmAction label="Delete material" ask="Delete this file?" yes="Delete" action={() => deleteMaterial(id)} className="text-ink-dim hover:text-red transition-colors shrink-0 p-1">
      <HugeiconsIcon icon={Delete02Icon} size={15} />
    </ConfirmAction>
  )
}
