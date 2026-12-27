import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Signature from '@/components/blog/Signature'
import Cover from '@/components/blog/Cover'
import PostBody from '@/components/blog/PostBody'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { SiWhatsapp } from 'react-icons/si'
import { getDb } from '@/lib/db'
import { isAdmin } from '@/lib/admin-auth'
import { tintFor, readingMinutes, postDate, type Post } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }

// Leaders can open a draft to see how it looks; everyone else only gets published posts.
const find = cache(async (slug: string) => {
  const db = getDb()
  if (!db) return null
  const rows = (await db`select * from posts where slug = ${slug}`) as Post[]
  const post = rows[0]
  return post && (post.published || (await isAdmin())) ? post : null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find((await params).slug)
  return post ? { title: post.title, description: post.blurb || undefined, robots: post.published ? undefined : { index: false } } : { title: 'Not found' }
}

export default async function PostPage({ params }: Props) {
  const post = await find((await params).slug)
  if (!post) notFound()
  const tint = tintFor(post.writer_name)
  const writer = { name: post.writer_name, role: post.writer_role, tint }
  const share = `https://wa.me/?text=${encodeURIComponent(`${post.title}\n${SITE_URL}/blog/${post.slug}`)}`

  return (
    <>
      <Nav />
      <main className="flex-1 bg-[#0A0C11] text-white pt-28">
        <article className="max-w-2xl mx-auto px-6 pb-24">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[14px] text-white/55"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /> All posts</Link>
          {!post.published && <p className="mt-4 rounded-full bg-[#EAD9AE] text-[#161613] text-[13px] px-4 py-2 w-fit">Draft: only leaders can see this</p>}
          <div className="mt-6 rounded-[28px] bg-[#f3f1ec] overflow-hidden"><Cover post={post} /></div>
          <p className="mt-8 text-[13px] text-white/45">{[post.tag, post.published_at && postDate(post.published_at), `${readingMinutes(post.body)} min read`].filter(Boolean).join(' · ')}</p>
          <h1 className="mt-3 font-display font-bold text-[clamp(2.3rem,9vw,3.6rem)] leading-[1.02] tracking-tight break-words">{post.title}</h1>
          <div className="mt-6 pb-8 mb-8 border-b border-white/10"><Signature {...writer} /></div>
          <PostBody text={post.body} tint={tint} />
          <div className="mt-10"><Signature {...writer} /></div>
          <a href={share} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[14px]"><SiWhatsapp size={15} /> Share</a>
        </article>
      </main>
      <Footer />
    </>
  )
}
