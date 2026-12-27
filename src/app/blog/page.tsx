import type { Metadata } from 'next'
import Link from 'next/link'
import Page, { card } from '@/components/Page'
import Signature from '@/components/blog/Signature'
import Cover from '@/components/blog/Cover'
import { getDb } from '@/lib/db'
import { tintFor, type Post } from '@/lib/blog'

export const metadata: Metadata = { title: 'Blog', description: 'Stories, testimonies and notes from the DLBC Youth Choir Makurdi.' }
export const dynamic = 'force-dynamic'

export default async function BlogPage() {
  const db = getDb()
  const posts = db ? ((await db`select * from posts where published order by published_at desc limit 60`.catch(() => [])) as Post[]) : []
  const [lead, ...rest] = posts
  const writer = (p: Post) => ({ name: p.writer_name, role: p.writer_role, tint: tintFor(p.writer_name) })

  return (
    <Page first="Notes from" second="the choir.">
      {!lead && (
        <div className={`${card} p-3`}>
          <div className="rounded-[16px] bg-white"><Cover post={{ art: 'pencil', photo_url: null }} className="max-h-64" /></div>
          <p className="p-4 text-[17px] text-white/70">First post coming soon.</p>
        </div>
      )}
      {lead && (
        <Link href={`/blog/${lead.slug}`} className="group block rounded-[28px] overflow-hidden text-[#161613] bg-[#f3f1ec]">
          <Cover post={lead} className="transition-transform duration-500 group-hover:scale-[1.03]" />
          <div className="relative bg-[#f3f1ec] p-6 sm:p-9">
            {lead.tag && <span className="inline-block rounded-full border-2 border-[#161613] px-3 py-1 text-[12px]">{lead.tag}</span>}
            <h2 className="mt-4 font-display font-bold text-[32px] sm:text-[44px] leading-[1.05] tracking-tight break-words">{lead.title}</h2>
            {lead.blurb && <p className="mt-3 text-[16px] text-[#161613]/65">{lead.blurb}</p>}
            <div className="mt-6"><Signature {...writer(lead)} light /></div>
          </div>
        </Link>
      )}
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {rest.map((p) => (
          <li key={p.id}>
            <Link href={`/blog/${p.slug}`} className={`${card} group h-full flex flex-col rounded-[24px] p-3`}>
              <div className="rounded-[16px] bg-white overflow-hidden"><Cover post={p} className="transition-transform duration-500 group-hover:scale-[1.04]" /></div>
              <div className="px-3 pt-5 pb-3 flex-1 flex flex-col">
                {p.tag && <p className="text-[12px] text-white/45">{p.tag}</p>}
                <h3 className="mt-1.5 mb-2 font-display font-semibold text-[23px] leading-tight break-words">{p.title}</h3>
                <p className="mb-5 text-[14px] text-white/55">{p.blurb}</p>
                <div className="mt-auto"><Signature {...writer(p)} /></div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  )
}
