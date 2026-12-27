'use client'

import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon, PauseIcon } from '@hugeicons/core-free-icons'

// TODO: wire up real audio src + cover art once recordings are available
const TRACKS = [
  { title: 'Hallelujah (Live)', meta: 'Sunday Service — 2026', duration: '4:12' },
  { title: 'Great Is Thy Faithfulness', meta: 'Easter Special — 2026', duration: '5:03' },
  { title: 'We Worship You', meta: 'Christmas Concert — 2025', duration: '3:48' },
  { title: 'In His Presence', meta: 'Youth Convention — 2025', duration: '6:21' },
  { title: 'Mighty God', meta: 'Sunday Service — 2025', duration: '4:55' },
  { title: 'Holy, Holy, Holy', meta: 'Anniversary Concert — 2024', duration: '5:30' },
]

// Deterministic per-bar heights and delays (no Math.random — this renders
// once on the server, a fresh random set on every hydration would mismatch).
const WAVEFORM_BARS = [40, 70, 45, 90, 55, 100, 60, 80, 35, 95, 50, 75, 42, 88, 58, 65, 48, 92, 38, 72]

export default function MusicClient() {
  const [playing, setPlaying] = useState<number | null>(null)
  const featured = TRACKS[0]

  return (
    <>
      <Nav />
      <main className="flex-1">

        {/* ── HERO — solid brand block + waveform motif, the featured track ── */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-surface relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-6 sm:px-10 text-center relative z-10">
            <Reveal>
              <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-4">Our Sound</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-5xl sm:text-6xl lg:text-7xl text-white mb-4">
                Music
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-white/70 text-[15px] leading-relaxed max-w-md mx-auto mb-10">
                Worship recorded live, the way it was sung — unedited hearts in the room with us.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex items-end justify-center gap-1 h-16 mb-10" aria-hidden>
                {WAVEFORM_BARS.map((h, i) => (
                  <span
                    key={i}
                    className="w-1 sm:w-1.5 rounded-full bg-white/30 animate-pulse"
                    style={{ height: `${h}%`, animationDelay: `${i * 0.08}s`, animationDuration: '1.6s' }}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-white/50 text-[11px] tracking-[0.2em] uppercase mb-2">Now Featured</p>
              <p className="font-accent italic font-normal text-2xl sm:text-3xl text-white">{featured.title}</p>
              <p className="text-white/60 text-[13px] mt-1">{featured.meta}</p>
            </Reveal>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-24 pt-16">

          <div className="flex flex-col gap-2">
            {TRACKS.map((track, i) => (
              <Reveal key={track.title} delay={i * 0.04}>
                <button
                  onClick={() => setPlaying(playing === i ? null : i)}
                  className="w-full flex items-center gap-5 border border-border rounded-sm px-5 sm:px-7 py-5 hover:border-blue-dim transition-colors text-left group"
                >
                  <div className="w-11 h-11 rounded-full border border-blue/40 flex items-center justify-center shrink-0 group-hover:bg-blue-faint transition-colors">
                    {playing === i ? (
                      <HugeiconsIcon icon={PauseIcon} size={14} className="text-blue" fill="currentColor" />
                    ) : (
                      <HugeiconsIcon icon={PlayIcon} size={14} className="text-blue" fill="currentColor" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-[15px] text-ink truncate">{track.title}</h3>
                    <p className="text-[12px] text-ink-dim">{track.meta}</p>
                  </div>
                  <span className="font-display text-[12px] text-ink-dim shrink-0">{track.duration}</span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="text-center text-[12px] text-ink-dim mt-10">
              More recordings added after every major service — check back soon.
            </p>
          </Reveal>

        </div>
      </main>
      <Footer />
    </>
  )
}
