import Avatar from '@/components/attendance/Avatar'
import { PARTS, PEOPLE } from '@/components/attendance/people'
import { HugeiconsIcon } from '@hugeicons/react'
import { CallIcon, WhatsappIcon, Search01Icon, Download01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'

// Mockup: every number here is made up to show the layout.
const WEEKS = [52, 61, 58, 70, 66, 78]
const BY_PART = [['Soprano', 18, 21], ['Alto', 14, 19], ['Tenor', 7, 12], ['Bass', 9, 13]] as const
const MISSED = ['@emmaigoche', '@surmounter']

export default function CMMock() {
  return (
    <main className="min-h-screen bg-[#0A0C11] text-white px-5 pt-8 pb-12">
      <h1 className="font-display font-bold text-[40px] leading-[1.02]">Good evening,<br /><span className="font-accent italic font-normal text-white/55">Pastor Ode.</span></h1>

      <section className="mt-7 rounded-[28px] bg-[#f3f1ec] text-[#161613] p-6">
        <p className="text-[14px] text-[#161613]/60">Last rehearsal</p>
        <p className="font-display font-bold text-[60px] leading-none mt-1">48<span className="text-[24px] text-[#161613]/45"> of 65</span></p>
        <div className="mt-5 flex items-end gap-2 h-24">
          {WEEKS.map((w, i) => <div key={i} className="flex-1 rounded-t-lg" style={{ height: `${w}%`, background: i === WEEKS.length - 1 ? '#161613' : '#d9d5cb' }} />)}
        </div>
        <p className="text-[12px] text-[#161613]/55 mt-2">Attendance, last six rehearsals</p>
      </section>

      <div className="grid grid-cols-2 gap-2.5 mt-3">
        {BY_PART.map(([part, n, all]) => (
          <div key={part} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-[12px] text-white/55">{part}</p>
            <p className="font-display font-bold text-[28px]">{n}<span className="text-white/35 text-[16px]">/{all}</span></p>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full" style={{ width: `${(n / all) * 100}%`, background: PARTS[part] }} /></div>
          </div>
        ))}
      </div>

      <h2 className="font-display font-semibold text-[26px] mt-10">Check on them</h2>
      <p className="text-[13px] text-white/50 mb-4">Missed the last three rehearsals.</p>
      <ul className="flex flex-col gap-2">
        {PEOPLE.filter((p) => MISSED.includes(p.handle)).map((p) => (
          <li key={p.handle} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <Avatar tint={PARTS[p.part]} extra={p.extra} size={48} />
            <span className="flex-1 min-w-0"><span className="block font-display font-semibold">{p.name}</span><span className="block text-[12px] text-white/45">{p.part}</span></span>
            <span className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center"><HugeiconsIcon icon={CallIcon} size={18} /></span>
            <span className="w-11 h-11 rounded-full bg-[#A9D5B5] text-[#161613] flex items-center justify-center"><HugeiconsIcon icon={WhatsappIcon} size={20} /></span>
          </li>
        ))}
      </ul>

      <h2 className="font-display font-semibold text-[26px] mt-10 mb-4">Everyone</h2>
      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-white/45 text-[15px]"><HugeiconsIcon icon={Search01Icon} size={18} /> Search a name</div>
      <ul className="mt-3 divide-y divide-white/10">
        {PEOPLE.map((p, i) => (
          <li key={p.handle} className="flex items-center gap-3 py-3">
            <Avatar tint={PARTS[p.part]} extra={p.extra} size={42} />
            <span className="flex-1 min-w-0"><span className="block text-[15px]">{p.name}</span><span className="block text-[12px] text-white/45">{p.part}</span></span>
            <span className="flex gap-1">{[0, 1, 2, 3, 4, 5].map((w) => <span key={w} className="w-2 h-5 rounded-full" style={{ background: (MISSED.includes(p.handle) && w > 2) || (i + w) % 5 === 1 ? 'rgba(255,255,255,0.12)' : PARTS[p.part] }} />)}</span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-2.5 mt-6">
        <span className="flex items-center justify-center gap-2 rounded-full bg-ink text-[#0A0C11] font-medium py-4 text-[14px]"><HugeiconsIcon icon={UserAdd01Icon} size={18} /> Add chorister</span>
        <span className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 text-[14px]"><HugeiconsIcon icon={Download01Icon} size={18} /> Report</span>
      </div>
    </main>
  )
}
