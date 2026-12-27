'use client'

import { useState } from 'react'
import Page from '@/components/Page'
import PhotoReveal from '@/components/PhotoReveal'
import ShareAlbum from '@/components/ShareAlbum'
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

// December retreat, 2026. Wide shots take the full row; tall ones sit two to a row.
const RETREAT = [
  { src: '/photos/retreat-2026/22.jpg', caption: 'Pastor Ezekiel Ode, Choir Master', shape: 'w' },
  { src: '/photos/retreat-2026/21.jpg', caption: 'Lead voices', shape: 'w' },
  { src: '/photos/retreat-2026/24.jpg', caption: 'Leading', shape: 't' },
  { src: '/photos/retreat-2026/27.jpg', caption: 'Before the choir', shape: 't' },
  { src: '/photos/retreat-2026/23.jpg', caption: 'In pink', shape: 'w' },
  { src: '/photos/retreat-2026/25.jpg', caption: 'Strings, waiting', shape: 'w' },
  { src: '/photos/retreat-2026/26.jpg', caption: 'Keeping time', shape: 'w' },
  { src: '/photos/retreat-2026/28.jpg', caption: 'On the mic', shape: 't' },
  { src: '/photos/retreat-2026/30.jpg', caption: 'Serving lunch', shape: 't' },
  { src: '/photos/retreat-2026/32.jpg', caption: 'Singing', shape: 'w' },
  { src: '/photos/retreat-2026/29.jpg', caption: 'Lunch break', shape: 'w' },
  { src: '/photos/retreat-2026/31.jpg', caption: 'A spoonful', shape: 'w' },
  { src: '/photos/retreat-2026/18.jpg', caption: 'Strings', shape: 'w' },
  { src: '/photos/retreat-2026/20.jpg', caption: 'The choir in song', shape: 't' },
  { src: '/photos/retreat-2026/05.jpg', caption: 'Keeping time', shape: 't' },
  { src: '/photos/retreat-2026/17.jpg', caption: 'Brass', shape: 'w' },
  { src: '/photos/retreat-2026/11.jpg', caption: 'Victor, conducting', shape: 'w' },
  { src: '/photos/retreat-2026/04.jpg', caption: 'Trumpet solo', shape: 't' },
  { src: '/photos/retreat-2026/10.jpg', caption: 'Trumpets', shape: 't' },
  { src: '/photos/retreat-2026/15.jpg', caption: 'Victor and Godswill, violin duet', shape: 'w' },
  { src: '/photos/retreat-2026/02.jpg', caption: 'Sharing a word', shape: 'w' },
  { src: '/photos/retreat-2026/07.jpg', caption: 'Leading the song', shape: 't' },
  { src: '/photos/retreat-2026/06.jpg', caption: 'Emma Igoche, before the song', shape: 't' },
  { src: '/photos/retreat-2026/14.jpg', caption: 'Violins', shape: 'w' },
  { src: '/photos/retreat-2026/09.jpg', caption: 'Listening', shape: 'w' },
  { src: '/photos/retreat-2026/08.jpg', caption: 'A quiet moment', shape: 't' },
  { src: '/photos/retreat-2026/19.jpg', caption: 'Mrs Deborah Ode', shape: 't' },
  { src: '/photos/retreat-2026/03.jpg', caption: 'On the trumpet', shape: 'w' },
  { src: '/photos/retreat-2026/12.jpg', caption: 'Retreat songs', shape: 'w' },
  { src: '/photos/retreat-2026/13.jpg', caption: 'On the keys', shape: 'w' },
  { src: '/photos/retreat-2026/01.jpg', caption: 'Pastor Ezekiel Ode with Mrs Isaac Success, former youth choir leader', shape: 'w' },
  { src: '/photos/retreat-2026/16.jpg', caption: 'Two keyboards', shape: 's' },
]

// One shared list so the lightbox can step through every photo on the page,
// hero mosaic included, regardless of which grid it was clicked from.
const ALL_PHOTOS = [...RETREAT.map((p) => ({ ...p, full: p.src.replace('retreat-2026/', 'retreat-2026/full/') })), ...HERO_PHOTOS, ...PHOTOS]

export default function GalleryClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <Page first="Moments" second="we kept." note="Worship, fellowship and life together. Tap a photo to open it.">
        <h2 id="retreat" className="scroll-mt-24 font-display font-semibold text-[28px] mb-1">December Retreat 2026</h2>
        <p className="text-[15px] text-white/55 mb-4">Were you there? Tap your photo to download or share it.</p>
        <div className="mb-5"><ShareAlbum path="/retreat" title="DLBC Youth Choir December Retreat photos" /></div>
        <div className="grid grid-cols-2 gap-2.5">
          {RETREAT.map((photo, i) => {
            const tall = photo.shape === 't'
            return (
              <PhotoReveal key={photo.src} className={tall ? '' : 'col-span-2'}>
                <PhotoTile
                  src={photo.src}
                  alt={photo.caption}
                  aspect={tall ? '2/3' : photo.shape === 's' ? '1/1' : '3/2'}
                  sizes={tall ? '(min-width: 768px) 384px, 50vw' : '(min-width: 768px) 768px, 100vw'}
                  className="rounded-2xl ring-1 ring-white/10"
                  priority={i === 0}
                  onClick={() => setOpenIndex(i)}
                />
              </PhotoReveal>
            )
          })}
        </div>

        <h2 className="font-display font-semibold text-[28px] mt-14 mb-5">Earlier</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {[...HERO_PHOTOS, ...PHOTOS].map((photo, i) => {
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
                  onClick={() => setOpenIndex(RETREAT.length + i)}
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
