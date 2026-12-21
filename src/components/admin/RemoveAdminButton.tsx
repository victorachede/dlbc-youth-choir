'use client'

import { useTransition } from 'react'
import { Trash2 } from 'lucide-react'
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
      <Trash2 size={15} />
    </button>
  )
}
