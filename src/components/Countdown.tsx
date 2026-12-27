'use client'

import { useEffect, useState } from 'react'

const UNITS = [['Days', 86400], ['Hours', 3600], ['Minutes', 60], ['Seconds', 1]] as const

/** Ticks down to an event. The server sends blank boxes: only the visitor's clock knows how long is left. */
export default function Countdown({ to, dark = false }: { to: string; dark?: boolean }) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const left = now === null ? null : Math.max(0, Math.floor((new Date(to).getTime() - now) / 1000))
  if (left === 0) return <p className="font-display font-bold text-[28px]">It&apos;s happening now.</p>

  const parts = UNITS.map(([label, size], i) => {
    if (left === null) return [label, '–'] as const
    const n = Math.floor((i ? left % UNITS[i - 1][1] : left) / size)
    return [label, String(n).padStart(2, '0')] as const
  })

  return (
    <div role="timer" aria-label="Time until the event" className="grid grid-cols-4 gap-2">
      {parts.map(([label, n]) => (
        <div key={label} className={`rounded-2xl py-4 text-center ${dark ? 'bg-[#0A0C11]/[0.07]' : 'bg-white/[0.06] border border-white/10'}`}>
          <span className="block font-display font-bold text-[clamp(1.8rem,8vw,3rem)] leading-none tabular-nums">{n}</span>
          <span className={`block text-[12px] mt-2 ${dark ? 'text-[#0A0C11]/60' : 'text-white/50'}`}>{label}</span>
        </div>
      ))}
    </div>
  )
}
