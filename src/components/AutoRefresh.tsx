'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/** Asks the server for the page again every so often, and as soon as the tab is looked at again. */
export default function AutoRefresh({ seconds }: { seconds: number }) {
  const router = useRouter()
  useEffect(() => {
    const again = () => { if (document.visibilityState === 'visible') router.refresh() }
    const id = setInterval(again, seconds * 1000)
    document.addEventListener('visibilitychange', again)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', again) }
  }, [router, seconds])
  return null
}
