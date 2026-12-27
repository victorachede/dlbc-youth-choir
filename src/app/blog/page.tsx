/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import Link from 'next/link'
import Page from '@/components/Page'
import Signature from '@/components/blog/Signature'
import { POSTS } from '@/components/blog/sample'

export const metadata: Metadata = { title: 'Blog (mockup)', robots: { index: false } }

export default function BlogPage() {
  const [lead, ...rest] = POSTS
  return (
    <Page first="Notes from" second="the choir." note="Sample posts, to show the design.">
      <Link href="/blog/sample" className="group block rounded-[28px] overflow-hidden text-[#161613]" style={{ background: lead.paper }}>
        <img src={`/illustrations/${lead.art}.svg`} alt="" className="w-full px-4 pt-6 transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.03]" />
        <div className="p-6 sm:p-9">
          <span className="inline-block rounded-full border-2 border-[#161613] px-3 py-1 text-[12px]">{lead.tag}</span>
          <h2 className="mt-4 font-display font-bold text-[32px] sm:text-[44px] leading-[1.05] tracking-tight">{lead.title}</h2>
          <p className="mt-3 text-[16px] text-[#161613]/65">{lead.blurb}</p>
          <div className="mt-6"><Signature {...lead.writer} light /></div>
        </div>
      </Link>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {rest.map((p, i) => (
          <li key={p.title} className={i === 2 ? 'sm:col-span-2' : ''}>
            <Link href="/blog/sample" className="group h-full flex flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-3">
              <div className="rounded-[16px] bg-white overflow-hidden">
                <img src={`/illustrations/${p.art}.svg`} alt="" className="w-full max-h-56 p-3 transition-transform duration-500 group-hover:rotate-1 group-hover:scale-[1.04]" />
              </div>
              <div className="px-3 pt-5 pb-3 flex-1 flex flex-col">
                <p className="text-[12px] text-white/45">{p.tag}</p>
                <h3 className="mt-1.5 font-display font-semibold text-[23px] leading-tight">{p.title}</h3>
                <p className="mt-2 mb-5 text-[14px] text-white/55">{p.blurb}</p>
                <div className="mt-auto"><Signature {...p.writer} /></div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  )
}
