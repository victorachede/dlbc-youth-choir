import { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'

/** The frame around signing in and first-time setup: a choir photo that fades into the form. */
export default function AuthShell({ title, note, children }: { title: ReactNode; note: string; children: ReactNode }) {
  return (
    <main className="min-h-[100svh] bg-[#0A0C11] text-white lg:grid lg:grid-cols-2">
      <div className="relative h-[38svh] lg:h-auto">
        <Image src="/photos/choir-group-solo.jpg" alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C11] via-[#0A0C11]/10 to-[#0A0C11]/50" />
        <Link href="/" className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#0A0C11]/70 backdrop-blur px-4 py-2.5 text-[13px]">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} /> Back to site
        </Link>
      </div>
      <div className="relative -mt-16 lg:mt-0 flex flex-col justify-center px-6 pb-12 lg:px-16">
        <div className="w-full max-w-sm mx-auto">
          <Image src="/dlbc-logo.png" alt="Deeper Life Bible Church" width={52} height={52} className="mb-5" />
          <h1 className="font-display font-bold tracking-tight leading-[1.02] text-[2.6rem]">{title}</h1>
          <p className="mt-3 mb-8 text-[15px] text-white/60">{note}</p>
          {children}
        </div>
      </div>
    </main>
  )
}
