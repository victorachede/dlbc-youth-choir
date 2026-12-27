'use client'

import { useTransition } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Loading03Icon } from '@hugeicons/core-free-icons'
import { deleteMaterial } from '@/app/admin/actions'

export default function DeleteButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition()

  return (
    <button
      onClick={() => {
        if (!confirm('Delete this material? This cannot be undone.')) return
        startTransition(() => deleteMaterial(id))
      }}
      disabled={pending}
      aria-label="Delete material"
      className="text-ink-dim hover:text-red transition-colors disabled:opacity-50 shrink-0"
    >
      {pending ? <HugeiconsIcon icon={Loading03Icon} size={15} className="animate-spin" /> : <HugeiconsIcon icon={Delete02Icon} size={15} />}
    </button>
  )
}
