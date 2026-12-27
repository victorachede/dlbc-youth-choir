'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/admin', label: 'Applications' },
  { href: '/admin/members', label: 'Members' },
  { href: '/admin/events', label: 'Events' },
  { href: '/admin/blog', label: 'Blog' },
  { href: '/admin/materials', label: 'Materials' },
  { href: '/admin/team', label: 'Team' },
]

export default function AdminTabs() {
  const pathname = usePathname()
  return (
    <nav className="border-b border-border px-6 flex gap-6 overflow-x-auto">
      {TABS.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`py-3 text-[13px] whitespace-nowrap border-b-2 -mb-px transition-colors ${
            pathname === t.href ? 'border-white text-ink' : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  )
}
