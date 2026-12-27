'use client'

import { useState } from 'react'
import Avatar from '@/components/attendance/Avatar'
import { PARTS, PEOPLE } from '@/components/attendance/people'
import { HugeiconsIcon } from '@hugeicons/react'
import { QrCodeIcon, Tick02Icon, Clock01Icon } from '@hugeicons/core-free-icons'

type Mark = 'in' | 'late' | undefined
const NEXT = (m: Mark): Mark => (m === undefined ? 'in' : m === 'in' ? 'late' : undefined)

export default function RollMock() {
  const [marks, setMarks] = useState<Record<string, Mark>>({ '@utsufaithie': 'in', '@tamara': 'in', '@victor': 'late', '@esthernwatu': 'in' })
  const here = PEOPLE.filter((p) => marks[p.handle]).length
  return (
    <main className="min-h-screen bg-[#0A0C11] text-white px-5 pt-8 pb-28">
      <p className="text-[13px] text-white/50">Rehearsal · today</p>
      <p className="font-display font-bold text-[64px] leading-none mt-1">{here}<span className="text-white/35 text-[30px]"> of {PEOPLE.length} here</span></p>
      <div className="grid grid-cols-4 gap-2 mt-5">
        {Object.entries(PARTS).map(([part, tint]) => {
          const all = PEOPLE.filter((p) => p.part === part)
          const n = all.filter((p) => marks[p.handle]).length
          return (
            <div key={part} className="rounded-2xl border border-white/10 bg-white/[0.04] p-2.5">
              <p className="text-[11px] text-white/55">{part}</p>
              <p className="font-display font-bold text-[22px]">{n}<span className="text-white/35 text-[14px]">/{all.length}</span></p>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full" style={{ width: `${(n / all.length) * 100}%`, background: tint }} /></div>
            </div>
          )
        })}
      </div>
      <ul className="mt-6 flex flex-col gap-2">
        {PEOPLE.map((p) => {
          const m = marks[p.handle]
          return (
            <li key={p.handle}>
              <button type="button" onClick={() => setMarks({ ...marks, [p.handle]: NEXT(m) })} className={`w-full flex items-center gap-3 rounded-2xl p-3 text-left border ${m ? 'bg-white/[0.08] border-white/20' : 'border-white/10'}`}>
                <Avatar tint={PARTS[p.part]} extra={p.extra} size={52} muted={!m} />
                <span className="flex-1 min-w-0">
                  <span className="block font-display font-semibold text-[17px]">{p.name}</span>
                  <span className="block text-[12px] text-white/45">{p.part}</span>
                </span>
                <span className={`w-11 h-11 rounded-full flex items-center justify-center border ${m === 'in' ? 'bg-[#A9D5B5] border-[#A9D5B5] text-[#161613]' : m === 'late' ? 'bg-[#EAD9AE] border-[#EAD9AE] text-[#161613]' : 'border-white/20'}`}>
                  {m && <HugeiconsIcon icon={m === 'in' ? Tick02Icon : Clock01Icon} size={20} />}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="fixed bottom-5 inset-x-5">
        <button type="button" className="w-full flex items-center justify-center gap-2 rounded-full bg-ink text-[#0A0C11] font-medium py-4 shadow-lg"><HugeiconsIcon icon={QrCodeIcon} size={20} /> Scan a card</button>
      </div>
    </main>
  )
}
