'use client'

import { useState, useTransition } from 'react'
import { createResetLink } from '@/app/reset/actions'

const pill = 'text-[13px] px-5 py-2 rounded-full border border-border text-ink'

export default function ResetLink({ kind, id, phone, label = 'Reset link' }: { kind: 'member' | 'admin'; id: string; phone?: string; label?: string }) {
  const [link, setLink] = useState('')
  const [copied, setCopied] = useState(false)
  const [busy, start] = useTransition()

  if (!link) {
    return <button type="button" disabled={busy} className={pill} onClick={() => start(async () => setLink((await createResetLink(kind, id)) ?? ''))}>{busy ? 'Making...' : label}</button>
  }
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^0/, '234')
  const text = encodeURIComponent(`Set a new password for the choir site (works once, for 24 hours): ${link}`)
  return (
    <div className="w-full flex flex-col gap-2">
      <p className="text-[12px] text-ink-muted break-all select-all">{link}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={pill} onClick={async () => { await navigator.clipboard.writeText(link); setCopied(true) }}>{copied ? 'Copied' : 'Copy'}</button>
        {digits && <a className={pill} target="_blank" rel="noreferrer" href={`https://wa.me/${digits}?text=${text}`}>Send on WhatsApp</a>}
        <a className={pill} href={link}>Open</a>
      </div>
    </div>
  )
}
