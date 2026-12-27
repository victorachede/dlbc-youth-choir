import type { Metadata } from 'next'
import Page from '@/components/Page'
import PhotoReveal from '@/components/PhotoReveal'
import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { LiveStreaming02Icon } from '@hugeicons/core-free-icons'

export const metadata: Metadata = {
  title: 'Live',
  description: 'Watch DLBC Youth Choir Makurdi services live, streamed straight from our Facebook page.',
}

// TODO: set this to the choir's actual Facebook Page URL (e.g.
// 'https://www.facebook.com/DLBCYouthChoirMakurdi') to activate the embed.
// The Facebook Page Plugin below always shows that page's most recent
// video/live post, so once set this needs no further updates per stream.
const FACEBOOK_PAGE_URL = ''

export default function LivePage() {
  return (
    <Page first="Watch" second="live." note="Can't make it in person? We stream services on Facebook.">
      {FACEBOOK_PAGE_URL ? (
        <div className="rounded-3xl overflow-hidden ring-1 ring-white/10">
          <iframe
            title="Live stream"
            src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(FACEBOOK_PAGE_URL)}&tabs=videos&width=640&height=720&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false`}
            width="100%"
            height="720"
            style={{ border: 'none', overflow: 'hidden', display: 'block' }}
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <PhotoReveal>
          <div className="relative aspect-[4/5] sm:aspect-[16/10] rounded-3xl overflow-hidden ring-1 ring-white/10">
            <Image src="/photos/cameraman.jpg" alt="A cameraman recording a service" fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C11] via-[#0A0C11]/30 to-transparent" />
            <div className="absolute inset-x-6 bottom-6">
              <p className="inline-flex items-center gap-2 font-display font-bold text-[24px]"><HugeiconsIcon icon={LiveStreaming02Icon} size={24} /> Not live right now</p>
              <p className="mt-2 text-[14px] text-white/70">Check back during service times.</p>
            </div>
          </div>
        </PhotoReveal>
      )}
    </Page>
  )
}
