import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getDb } from '@/lib/db'
import AuthShell from '@/components/admin/AuthShell'
import SetupForm from './SetupForm'

export const metadata: Metadata = { title: 'Admin Setup', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function SetupPage() {
  const db = getDb()
  const admins = db ? await db`select 1 from admins limit 1` : [{}]
  if (admins.length) redirect('/admin/login')
  return (
    <AuthShell title="Create the admin." note="First time only. You need the setup code.">
      <SetupForm />
    </AuthShell>
  )
}
