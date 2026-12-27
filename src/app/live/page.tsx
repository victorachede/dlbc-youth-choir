import type { Metadata } from 'next'
import Page, { primary, ghost } from '@/components/Page'

export const metadata: Metadata = {
  title: 'Live',
  description: 'Videos and live streams from DLBC Youth Choir Makurdi.',
}

// Add the choir's Facebook Page address to show a button for it.
const FACEBOOK_PAGE_URL = ''

const YOUTUBE = 'https://www.youtube.com/@dlsovoicebenuecentral'
// Every channel has an "uploads" playlist: its ID with UC swapped for UU. New videos show up by themselves.
const UPLOADS = 'UUYvY8Q7kyFsiRqMsfIJJrXA'

export default function LivePage() {
  return (
    <Page first="Watch" second="us." note="Our videos, and our services when we stream them.">
      <div className="rounded-3xl overflow-hidden ring-1 ring-white/10 aspect-video bg-black">
        <iframe
          title="Videos from our YouTube channel"
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${UPLOADS}`}
          className="w-full h-full"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="flex flex-wrap gap-3 mt-5">
        <a href={`${YOUTUBE}?sub_confirmation=1`} target="_blank" rel="noreferrer" className={primary}>Subscribe on YouTube</a>
        <a href={`${YOUTUBE}/streams`} target="_blank" rel="noreferrer" className={ghost}>Live streams</a>
        {FACEBOOK_PAGE_URL && <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noreferrer" className={ghost}>Watch on Facebook</a>}
      </div>
    </Page>
  )
}
