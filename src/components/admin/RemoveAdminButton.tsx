'use client'

import { useTransition } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import { removeAdmin } from '@/app/admin/actions'

export default function RemoveAdminButton({ id }: { id: string }) {
  const [pending, start] = useTransition()
  return (
    <button
      aria-label="Remove access"
      disabled={pending}
      onClick={() => { if (confirm('Remove this person\'s access?')) start(() => removeAdmin(id)) }}
      className="text-ink-dim hover:text-red transition-colors disabled:opacity-50"
    >
      <HugeiconsIcon icon={Delete02Icon} size={15} />
    </button>
  )
}
