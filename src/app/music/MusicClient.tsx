import Link from 'next/link'
import Page, { ghost } from '@/components/Page'
import PhotoReveal from '@/components/PhotoReveal'
import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'

export default function MusicClient() {
  return (
    <Page first="Our" second="sound." note="Recordings are on the way.">
      <PhotoReveal>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-white/10">
          <Image src="/photos/soloist-mic.jpg" alt="A soloist singing" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
      </PhotoReveal>
      <Link href="/live" className={`${ghost} mt-8`}>Watch us live <HugeiconsIcon icon={ArrowRight02Icon} size={16} /></Link>
    </Page>
  )
}
