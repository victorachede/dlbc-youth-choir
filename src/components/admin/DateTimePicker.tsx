'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'

const two = (n: number) => String(n).padStart(2, '0')
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** A calendar and a time, sent with the form as one value: yyyy-mm-ddThh:mm, Nigeria time. */
export default function DateTimePicker({ name }: { name: string }) {
  // Nigeria is an hour ahead of UTC all year.
  const [today] = useState(() => new Date(Date.now() + 3600_000).toISOString().slice(0, 10))
  const [view, setView] = useState(() => ({ y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) - 1 }))
  const [date, setDate] = useState('')
  const [hour, setHour] = useState(5)
  const [minute, setMinute] = useState(0)
  const [pm, setPm] = useState(true)

  const blanks = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay()
  const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate()
  const move = (by: number) => {
    const d = new Date(Date.UTC(view.y, view.m + by, 1))
    setView({ y: d.getUTCFullYear(), m: d.getUTCMonth() })
  }
  const value = date ? `${date}T${two((hour % 12) + (pm ? 12 : 0))}:${two(minute)}` : ''
  const round = 'w-10 h-10 rounded-full border border-border flex items-center justify-center text-ink-muted hover:text-ink'
  const step = (label: string, shown: string, down: () => void, up: () => void) => (
    <div className="flex items-center gap-2">
      <button type="button" onClick={down} aria-label={`Earlier ${label}`} className={round}>−</button>
      <span className="w-8 text-center text-[18px] text-ink tabular-nums">{shown}</span>
      <button type="button" onClick={up} aria-label={`Later ${label}`} className={round}>+</button>
    </div>
  )

  return (
    <div className="rounded-2xl border border-border p-4">
      <input type="hidden" name={name} value={value} />
      <div className="flex items-center justify-between mb-3">
        <button type="button" onClick={() => move(-1)} aria-label="Previous month" className={round}><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></button>
        <p className="text-[15px] text-ink">{MONTHS[view.m]} {view.y}</p>
        <button type="button" onClick={() => move(1)} aria-label="Next month" className={round}><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="text-[12px] text-ink-dim py-1">{d}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const day = `${view.y}-${two(view.m + 1)}-${two(i + 1)}`
          return (
            <button key={day} type="button" disabled={day < today} onClick={() => setDate(day)} aria-pressed={date === day}
              className={`aspect-square rounded-full text-[14px] ${date === day ? 'bg-ink text-[#0A0C11]' : day === today ? 'border border-border text-ink' : 'text-ink hover:bg-white/10'} disabled:opacity-25 disabled:hover:bg-transparent`}>
              {i + 1}
            </button>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 mt-4 pt-4 border-t border-border">
        {step('hour', String(hour), () => setHour(((hour + 10) % 12) + 1), () => setHour((hour % 12) + 1))}
        {step('minutes', two(minute), () => setMinute((minute + 45) % 60), () => setMinute((minute + 15) % 60))}
        <div className="flex gap-1">
          {[false, true].map((v) => (
            <button key={String(v)} type="button" onClick={() => setPm(v)} aria-pressed={pm === v} className={`px-4 py-2 rounded-full text-[13px] border ${pm === v ? 'bg-ink border-ink text-[#0A0C11]' : 'border-border text-ink-muted'}`}>{v ? 'PM' : 'AM'}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
