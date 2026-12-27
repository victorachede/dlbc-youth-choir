import Link from 'next/link'
import Page, { card, ghost } from '@/components/Page'
import Reveal from '@/components/Reveal'
import PhotoReveal from '@/components/PhotoReveal'
import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { MusicNote01Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'

// TODO: add the recordings (and their play buttons) once the choir sends the audio.
const TRACKS = [
  { title: 'Hallelujah (Live)', meta: 'Sunday Service — 2026' },
  { title: 'Great Is Thy Faithfulness', meta: 'Easter Special — 2026' },
  { title: 'We Worship You', meta: 'Christmas Concert — 2025' },
  { title: 'In His Presence', meta: 'Youth Convention — 2025' },
  { title: 'Mighty God', meta: 'Sunday Service — 2025' },
  { title: 'Holy, Holy, Holy', meta: 'Anniversary Concert — 2024' },
]

export default function MusicClient() {
  return (
    <Page first="Our" second="sound." note="Recordings are on the way. These are the songs to listen out for.">
      <PhotoReveal>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-white/10">
          <Image src="/photos/soloist-mic.jpg" alt="A soloist singing" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
      </PhotoReveal>
      <ol className="mt-3 flex flex-col gap-2.5">
        {TRACKS.map((t) => (
          <li key={t.title}>
            <Reveal>
              <div className={`${card} flex items-center gap-4 p-4`}>
                <span className="w-11 h-11 shrink-0 rounded-full bg-white/10 flex items-center justify-center"><HugeiconsIcon icon={MusicNote01Icon} size={18} /></span>
                <div className="min-w-0">
                  <h2 className="font-display font-medium text-[17px] truncate">{t.title}</h2>
                  <p className="text-[13px] text-white/50 mt-0.5">{t.meta}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Link href="/live" className={`${ghost} mt-8`}>Watch us live <HugeiconsIcon icon={ArrowRight02Icon} size={16} /></Link>
    </Page>
  )
}
