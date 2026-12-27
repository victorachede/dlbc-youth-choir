/* eslint-disable @next/next/no-img-element */
import Page, { card, primary } from '@/components/Page'

// Mockup: nothing is sent yet, and no fees are shown until the choir and church agree them.
const OFFER = [
  ['17', 'Brass', 'Trumpets and more, for a grand entrance'],
  ['18', 'Strings', 'Violins for the quiet, beautiful moments'],
  ['20', 'The full choir', 'Hymns and anthems in four parts'],
] as const

const field = 'w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-[16px] text-white placeholder:text-white/35 outline-none'

export default function BookMock() {
  return (
    <Page first="Book our" second="choir." note="Voices, strings, brass and keys for your wedding, thanksgiving or event.">
      <img src="/photos/retreat-2026/15.jpg" alt="Violin duet at the December retreat" className="w-full aspect-[3/2] object-cover rounded-[28px]" />

      <h2 className="font-display font-semibold text-[28px] mt-12 mb-4">What we bring</h2>
      <ul className="flex flex-col gap-2.5">
        {OFFER.map(([photo, name, line]) => (
          <li key={name} className={`${card} flex items-center gap-4 p-3`}>
            <img src={`/photos/retreat-2026/${photo}.jpg`} alt="" className="w-20 h-20 rounded-2xl object-cover" />
            <span><span className="block font-display font-semibold text-[19px]">{name}</span><span className="block text-[14px] text-white/55 mt-0.5">{line}</span></span>
          </li>
        ))}
      </ul>

      <h2 className="font-display font-semibold text-[28px] mt-12 mb-4">Ask for a date</h2>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {['Wedding', 'Thanksgiving', 'Funeral service', 'Concert', 'Something else'].map((c, i) => (
            <span key={c} className={`rounded-full px-4 py-2.5 text-[14px] border ${i === 0 ? 'bg-ink text-[#0A0C11] border-ink' : 'border-white/15'}`}>{c}</span>
          ))}
        </div>
        <input className={field} placeholder="Your name" />
        <input className={field} placeholder="Phone or WhatsApp number" />
        <input className={field} placeholder="Date, e.g. 14 February" />
        <input className={field} placeholder="Where is it?" />
        <textarea className={field} rows={3} placeholder="Anything we should know" />
        <button type="button" className={`${primary} w-full mt-1`}>Send request</button>
        <p className="text-[13px] text-white/45 text-center">We&apos;ll call you back with availability and the fee.</p>
      </div>
    </Page>
  )
}
