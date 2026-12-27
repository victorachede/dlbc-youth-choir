import Link from 'next/link'
import { getDb, type Application } from '@/lib/db'
import ApplicationCard from '@/components/admin/ApplicationCard'
import { HugeiconsIcon } from '@hugeicons/react'
import { Download04Icon } from '@hugeicons/core-free-icons'

export const dynamic = 'force-dynamic'

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<{ branch?: string; status?: string }> }) {
  const { branch, status } = await searchParams
  const db = getDb()
  if (!db) {
    return <p className="text-[14px] text-ink-muted">The database isn&apos;t connected yet. Add DATABASE_URL in the project settings.</p>
  }
  const all = (await db`select * from applications order by created_at desc`) as Application[]
  const rows = all.filter((a) => (!branch || a.branch === branch) && (!status || a.status === status))
  const count = (s: string) => all.filter((a) => a.status === s).length
  const branches = [...new Set(all.map((a) => a.branch))]

  const chip = (href: string, label: string, on: boolean) => (
    <Link key={label} href={href} className={`text-[12px] px-3 py-1.5 rounded-full border ${on ? 'border-red text-ink' : 'border-border text-ink-muted hover:border-blue-dim'}`}>{label}</Link>
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-2">Applications</p>
          <h1 className="font-display font-bold text-3xl text-ink">{all.length} {all.length === 1 ? 'person has' : 'people have'} applied</h1>
        </div>
        <a href="/admin/applications/export" className="inline-flex items-center gap-2 text-[13px] text-blue border border-border rounded-full px-4 py-2 hover:border-blue-dim">
          <HugeiconsIcon icon={Download04Icon} size={13} /> CSV
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {['new', 'contacted', 'accepted', 'declined'].map((s) => (
          <div key={s} className="border border-border rounded-sm p-4">
            <p className="font-display text-2xl text-ink">{count(s)}</p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-ink-dim">{s}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {chip('/admin', 'All', !branch && !status)}
        {['new', 'contacted', 'accepted', 'declined'].map((s) => chip(`/admin?status=${s}`, s, status === s))}
        {branches.map((b) => chip(`/admin?branch=${encodeURIComponent(b)}`, b, branch === b))}
      </div>

      <div className="flex flex-col gap-3">
        {rows.map((a) => <ApplicationCard key={a.id} a={a} />)}
        {rows.length === 0 && <p className="text-[14px] text-ink-dim">No applications here yet.</p>}
      </div>
    </div>
  )
}
