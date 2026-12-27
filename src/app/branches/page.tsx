import type { Metadata } from 'next'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import Page, { card, primary } from '@/components/Page'
import { HugeiconsIcon } from '@hugeicons/react'
import { Location01Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'

export const metadata: Metadata = {
  title: 'Branches',
  description:
    'DLBC Youth Choir branches across Benue State — Makurdi, Guma, Konshisha, Wannune, Oju, and Otukpo.',
}

const BRANCHES = [
  { name: 'Makurdi', tag: 'Headquarters' },
  { name: 'Guma', tag: 'Branch' },
  { name: 'Konshisha', tag: 'Branch' },
  { name: 'Wannune', tag: 'Branch' },
  { name: 'Oju', tag: 'Branch' },
  { name: 'Otukpo', tag: 'Branch' },
]

export default function BranchesPage() {
  return (
    <Page first="One choir," second="six places." note="Each branch raises its own voices, all part of the same family.">
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {BRANCHES.map((branch, i) => (
          <li key={branch.name}>
            <Reveal delay={(i % 2) * 0.06} className="h-full">
              <Link href={`/join?branch=${encodeURIComponent(branch.name)}`} className={`${card} group h-full flex items-center gap-4 p-5 hover:bg-white/[0.07] transition-colors`}>
                <span className="w-12 h-12 shrink-0 rounded-full bg-white/10 group-hover:bg-ink group-hover:text-[#0A0C11] flex items-center justify-center transition-colors">
                  <HugeiconsIcon icon={Location01Icon} size={20} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-display font-semibold text-[20px]">{branch.name}</span>
                  <span className="block text-[13px] text-white/50">{branch.tag === 'Headquarters' ? 'Headquarters' : 'Benue State'}</span>
                </span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="text-white/60" />
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-[15px] text-white/60 mb-5">No branch near you? Apply and we&apos;ll connect you.</p>
      <Link href="/join" className={primary}>Join the choir</Link>
    </Page>
  )
}
