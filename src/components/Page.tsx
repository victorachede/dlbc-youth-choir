import { ReactNode } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'

export const card = 'rounded-2xl border border-white/10 bg-white/[0.03]'
export const primary = 'inline-flex items-center justify-center gap-2 bg-ink text-[#0A0C11] text-[15px] font-medium px-8 py-4 rounded-full hover:brightness-90 transition'
export const ghost = 'inline-flex items-center justify-center gap-2 border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors'

/** The frame every inner page shares: a big two-part heading, a line under it, then the page. */
export default function Page({ first, second, note, children }: { first: string; second: string; note?: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="flex-1 bg-[#0A0C11] text-white overflow-x-clip pt-32 sm:pt-40">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 pb-24">
          <Reveal>
            <h1 className="font-display font-bold leading-[0.98] tracking-[-0.03em] text-[clamp(2.9rem,11vw,6rem)]">
              {first}<br /><span className="font-accent italic font-normal text-white/55">{second}</span>
            </h1>
          </Reveal>
          {note && <p className="mt-6 text-white/70 text-[17px] leading-relaxed max-w-md">{note}</p>}
          <div className="mt-12">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  )
}
