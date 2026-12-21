import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getDb } from '@/lib/db'
import SetupForm from './SetupForm'

export const metadata: Metadata = { title: 'Admin Setup', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function SetupPage() {
  const db = getDb()
  const admins = db ? await db`select 1 from admins limit 1` : [{}]
  if (admins.length) redirect('/admin/login')
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-surface">
      <div className="mb-10 text-center">
        <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-2">First time</p>
        <h1 className="font-display font-bold text-3xl text-ink">Create the admin</h1>
      </div>
      <SetupForm />
    </main>
  )
}
