import { Caveat } from 'next/font/google'

const hand = Caveat({ subsets: ['latin'], weight: '700' })

/** A writer's name in handwriting, with their initial in a tinted circle and a drawn flourish under the name. */
export default function Signature({ name, role, tint, light = false }: { name: string; role: string; tint: string; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span aria-hidden="true" className={`${hand.className} w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-[26px] text-[#161613] border-2 border-[#161613]`} style={{ background: tint, boxShadow: '3px 3px 0 rgba(22,22,19,.18)' }}>
        {name[0]}
      </span>
      <span className="leading-none">
        <span className={`${hand.className} block text-[26px] ${light ? 'text-[#161613]' : 'text-white'}`}>{name}</span>
        <svg aria-hidden="true" width="92" height="8" viewBox="0 0 92 8" fill="none"><path d="M2 5 C20 1, 34 8, 50 4 S76 2, 90 4" stroke={tint} strokeWidth="3" strokeLinecap="round" /></svg>
        <span className={`block text-[12px] ${light ? 'text-[#161613]/55' : 'text-white/45'}`}>{role}</span>
      </span>
    </span>
  )
}
