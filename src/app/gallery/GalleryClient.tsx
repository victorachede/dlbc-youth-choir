'use client'

import { useState } from 'react'
import Page from '@/components/Page'
import PhotoReveal from '@/components/PhotoReveal'
import PhotoTile from '@/components/PhotoTile'
import Lightbox from '@/components/Lightbox'

const HERO_PHOTOS = [
  { src: '/photos/string-orchestra.jpg', caption: 'Strings — Combine Service' },
  { src: '/photos/choir-group-solo.jpg', caption: 'Full Choir in Worship' },
  { src: '/photos/lineup-formal.jpg', caption: 'Robed & Ready' },
  { src: '/photos/soloist-mic.jpg', caption: 'A Lifted Voice' },
  { src: '/photos/sax-solo.jpg', caption: 'Saxophone Solo' },
]

const PHOTOS = [
  { src: '/photos/preacher-mic.jpg', caption: 'The Word Preached', aspect: '3/2' },
  { src: '/photos/keyboard-trio.jpg', caption: 'Keys Section', aspect: '3/2' },
  { src: '/photos/woodwind-group.jpg', caption: 'Woodwinds', aspect: '3/2' },
  { src: '/photos/cameraman.jpg', caption: 'Behind the Scenes', aspect: '3/2' },
  { src: '/photos/brass-trio.jpg', caption: 'Brass Section', aspect: '3/2' },
  { src: '/photos/crowd-stadium.jpg', caption: 'The Congregation', aspect: '3/2' },
  { src: '/photos/flute-duet.jpg', caption: 'Flute Duet', aspect: '3/4' },
  { src: '/photos/duet-mics.jpg', caption: 'Harmony', aspect: '3/2' },
  { src: '/photos/blue-choir-formation.jpg', caption: 'State Combine Service', aspect: '3/2' },
  { src: '/photos/keyboard-trio-tent.jpg', caption: 'Sound Check', aspect: '3/2' },
  { src: '/photos/speaker-lineup.jpg', caption: 'Addressing the Choir', aspect: '3/2' },
  { src: '/photos/choir-lineup-boys.jpg', caption: 'Standing in Order', aspect: '3/2' },
]

// One shared list so the lightbox can step through every photo on the page,
// hero mosaic included, regardless of which grid it was clicked from.
const ALL_PHOTOS = [...HERO_PHOTOS, ...PHOTOS]

export default function GalleryClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <Page first="Moments" second="we kept." note="Worship, fellowship and life together. Tap a photo to open it.">
        <div className="grid grid-cols-2 gap-2.5">
          {ALL_PHOTOS.map((photo, i) => {
            // Every fifth photo takes the full width.
            const wide = i % 5 === 0
            return (
              <PhotoReveal key={photo.src} delay={wide ? 0 : ((i % 5) % 2 === 0 ? 0.12 : 0)} className={wide ? 'col-span-2' : ''}>
                <PhotoTile
                  src={photo.src}
                  alt={photo.caption}
                  aspect={wide ? '4/3' : '3/4'}
                  sizes={wide ? '(min-width: 768px) 768px, 100vw' : '(min-width: 768px) 384px, 50vw'}
                  className="rounded-2xl ring-1 ring-white/10"
                  priority={i === 0}
                  onClick={() => setOpenIndex(i)}
                />
              </PhotoReveal>
            )
          })}
        </div>
      </Page>
      <Lightbox photos={ALL_PHOTOS} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </>
  )
}
