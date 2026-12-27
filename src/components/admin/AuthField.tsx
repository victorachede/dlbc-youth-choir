'use client'

import { InputHTMLAttributes, useState } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons'

/** A labelled input with its icon; a password one can be shown and hidden again. */
export default function AuthField({ label, icon, type = 'text', ...input }: { label: string; icon: IconSvgElement } & InputHTMLAttributes<HTMLInputElement>) {
  const [shown, setShown] = useState(false)
  const secret = type === 'password'
  return (
    <label className="block">
      <span className="block text-[13px] text-white/60 mb-2">{label}</span>
      <span className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 focus-within:border-white/60 transition-colors">
        <HugeiconsIcon icon={icon} size={19} className="shrink-0 text-[#8c8d92]" />
        {/* 16px keeps phones from zooming in when the field is tapped. */}
        <input {...input} type={secret && shown ? 'text' : type} className="w-full min-w-0 bg-transparent py-4 text-[16px] outline-none placeholder:text-white/30" />
        {secret && (
          <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? 'Hide password' : 'Show password'} className="shrink-0 -mr-1 p-1 text-[#a3a4a8] hover:text-white">
            <HugeiconsIcon icon={shown ? ViewOffSlashIcon : ViewIcon} size={19} />
          </button>
        )}
      </span>
    </label>
  )
}
