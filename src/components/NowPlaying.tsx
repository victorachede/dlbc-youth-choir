'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon, PauseIcon } from '@hugeicons/core-free-icons'

type Song = { id: string; title: string }

/**
 * A player at the bottom of every page for the newest song. It lives in the layout, so the music carries on between
 * pages. Browsers don't let a site start sound by itself: the visitor taps play.
 */
export default function NowPlaying() {
  const [song, setSong] = useState<Song | null>(null)
  const [playing, setPlaying] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const path = usePathname()
  const hidden = path.startsWith('/admin') || path.startsWith('/members')

  useEffect(() => {
    fetch('/api/now-playing').then((r) => r.json()).then((d) => setSong(d.song)).catch(() => {})
    // Asked again on each page, so it appears after signing in and goes after signing out.
  }, [path])

  useEffect(() => { if (hidden) audio.current?.pause() }, [hidden])

  // One sound at a time: starting any player on the page stops the others.
  useEffect(() => {
    const only = (e: Event) => document.querySelectorAll('audio').forEach((a) => { if (a !== e.target) a.pause() })
    document.addEventListener('play', only, true)
    return () => document.removeEventListener('play', only, true)
  }, [])

  if (!song) return null
  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play().catch(() => setPlaying(false))
    else a.pause()
  }

  return (
    <>
    {/* Room at the end of the page, so the player never covers the footer. */}
    {!hidden && <div aria-hidden="true" className="h-24 shrink-0 bg-[#0A0C11]" />}
    <div className={hidden ? 'hidden' : 'fixed bottom-4 inset-x-4 z-30 mx-auto max-w-sm'}>
      <audio ref={audio} src={`/materials/file/${song.id}`} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#10131a]/90 backdrop-blur-md py-2 pl-2 pr-5 text-white shadow-lg">
        <button type="button" onClick={toggle} aria-label={playing ? `Pause ${song.title}` : `Play ${song.title}`} className="w-11 h-11 shrink-0 rounded-full bg-ink text-[#0A0C11] flex items-center justify-center">
          <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={18} fill="currentColor" />
        </button>
        <div className="min-w-0">
          <p className="text-[12px] text-white/50">{playing ? 'Now playing' : 'Tap to listen'}</p>
          <p className="text-[14px] truncate">{song.title}</p>
        </div>
      </div>
    </div>
    </>
  )
}
