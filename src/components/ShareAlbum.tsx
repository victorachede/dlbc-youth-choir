'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Share08Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { ghost } from '@/components/Page'

/** Sends the link to one album: the phone's share sheet where there is one, otherwise the clipboard. */
export default function ShareAlbum({ path, title }: { path: string; title: string }) {
  const [copied, setCopied] = useState(false)

  async function share() {
    const url = `${window.location.origin}${path}`
    try {
      if (navigator.share) return await navigator.share({ title, text: title, url })
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') return
    }
    await navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {})
  }

  return (
    <button type="button" onClick={share} className={`${ghost} inline-flex items-center gap-2`}>
      <HugeiconsIcon icon={copied ? Tick02Icon : Share08Icon} size={16} /> {copied ? 'Link copied' : 'Share the album'}
    </button>
  )
}
