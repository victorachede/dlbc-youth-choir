'use client'

import { useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon, PauseIcon } from '@hugeicons/core-free-icons'

const clock = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')

export default function AudioPlayer({ src, title }: { src: string; title: string }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [at, setAt] = useState(0)
  const [length, setLength] = useState(0)

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play().catch(() => setPlaying(false))
    else a.pause()
  }
  const seek = (to: number) => {
    const a = audio.current
    if (!a || !length) return
    a.currentTime = Math.min(length, Math.max(0, to))
    setAt(a.currentTime)
  }

  return (
    <div className="flex items-center gap-3">
      <audio ref={audio} src={src} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)} onDurationChange={(e) => setLength(e.currentTarget.duration)} />
      <button type="button" onClick={toggle} aria-label={playing ? `Pause ${title}` : `Play ${title}`} className="w-11 h-11 shrink-0 rounded-full bg-ink text-[#0A0C11] flex items-center justify-center">
        <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={18} fill="currentColor" />
      </button>
      <div role="slider" tabIndex={0} aria-label={`Position in ${title}`} aria-valuemin={0} aria-valuemax={Math.round(length)} aria-valuenow={Math.round(at)} aria-valuetext={clock(at)}
        onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); seek(((e.clientX - r.left) / r.width) * length) }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') seek(at + 5); if (e.key === 'ArrowLeft') seek(at - 5) }}
        className="flex-1 py-4 cursor-pointer">
        <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div className="h-full bg-ink" style={{ width: `${length ? (at / length) * 100 : 0}%` }} />
        </div>
      </div>
      <span className="text-[13px] text-white/55 tabular-nums">{clock(at)}{length ? ` / ${clock(length)}` : ''}</span>
    </div>
  )
}
