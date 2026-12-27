/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Signature from '@/components/blog/Signature'
import { POSTS } from '@/components/blog/sample'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'

export const metadata: Metadata = { title: 'Blog post (mockup)', robots: { index: false } }

export default function SamplePost() {
  const p = POSTS[0]
  return (
    <>
      <Nav />
      <main className="flex-1 bg-[#0A0C11] text-white pt-28">
        <article className="max-w-2xl mx-auto px-6 pb-24">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[14px] text-white/55"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /> All posts</Link>
          <div className="mt-6 rounded-[28px] bg-[#f3f1ec] p-4"><img src={`/illustrations/${p.art}.svg`} alt="" className="w-full" /></div>
          <p className="mt-8 text-[13px] text-white/45">{p.tag} · Sample post · 3 min read</p>
          <h1 className="mt-3 font-display font-bold text-[clamp(2.3rem,9vw,3.6rem)] leading-[1.02] tracking-tight">{p.title}</h1>
          <div className="mt-6 pb-8 border-b border-white/10"><Signature {...p.writer} /></div>
          <div className="mt-8 flex flex-col gap-6 text-[18px] leading-[1.75] text-white/75">
            <p>This is sample text to show how a post reads. A real writer’s words go here, set large and roomy so they are easy to read on a phone.</p>
            <p>Short paragraphs, one idea at a time. A heading can break up a longer piece.</p>
            <h2 className="font-display font-semibold text-[26px] text-white leading-tight">A heading inside the post</h2>
            <blockquote className="relative rounded-[22px] bg-[#f3f1ec] text-[#161613] p-7 font-accent italic text-[23px] leading-snug" style={{ boxShadow: '8px 8px 0 #F4B9A0' }}>
              A line worth remembering gets pulled out like this.
            </blockquote>
            <p>And the story carries on, ending with the writer’s name signed at the bottom.</p>
            <div className="pt-4"><Signature {...p.writer} /></div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
