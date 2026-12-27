import type { Metadata } from 'next'
import Page, { card } from '@/components/Page'
import AutoRefresh from '@/components/AutoRefresh'
import { getDb } from '@/lib/db'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon, AlertCircleIcon } from '@hugeicons/core-free-icons'

export const metadata: Metadata = { title: 'Status', description: 'Is the choir website working right now?' }
export const dynamic = 'force-dynamic'

/** Asks each part for something real, so "working" is only shown when it answered just now. */
async function answers(query: (db: NonNullable<ReturnType<typeof getDb>>) => Promise<unknown>) {
  const db = getDb()
  if (!db) return false
  try {
    await Promise.race([query(db), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 5000))])
    return true
  } catch {
    return false
  }
}

export default async function StatusPage() {
  const [applications, events, materials] = await Promise.all([
    answers((db) => db`select 1 from applications limit 1`),
    answers((db) => db`select 1 from events limit 1`),
    answers((db) => db`select 1 from materials limit 1`),
  ])
  const parts = [
    { name: 'Website', ok: true },
    { name: 'Join applications', ok: applications },
    { name: 'Events', ok: events },
    { name: 'Music materials', ok: materials },
  ]
  const good = parts.every((p) => p.ok)
  const checked = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Africa/Lagos' }).format(new Date())

  return (
    <Page first={good ? 'All is' : 'Something'} second={good ? 'well.' : 'is off.'} note={`Checked ${checked}, Nigeria time. Updates by itself.`}>
      <ul className="flex flex-col gap-2.5">
        {parts.map((p) => (
          <li key={p.name} className={`${card} flex items-center gap-4 p-5`}>
            <HugeiconsIcon icon={p.ok ? CheckmarkCircle02Icon : AlertCircleIcon} size={22} className={p.ok ? 'text-emerald-400' : 'text-red'} />
            <span className="flex-1 text-[16px]">{p.name}</span>
            <span className="text-[14px] text-white/55">{p.ok ? 'Working' : 'Not answering'}</span>
          </li>
        ))}
      </ul>
      <AutoRefresh seconds={30} />
    </Page>
  )
}
