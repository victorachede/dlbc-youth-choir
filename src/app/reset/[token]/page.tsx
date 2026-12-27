import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/admin/AuthShell'
import { readResetToken } from '@/lib/reset-link'
import ResetForm from './ResetForm'

export const metadata: Metadata = { title: 'New password', robots: { index: false, follow: false }, referrer: 'no-referrer' }
export const dynamic = 'force-dynamic'

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const who = await readResetToken(token)
  return (
    <AuthShell title={who ? 'New password.' : 'Link expired.'} note={who ? `For ${who.who}. At least 8 characters.` : 'Each link works once, for 24 hours. Ask a choir leader for a new one.'}>
      {who ? <ResetForm token={token} /> : <Link href="/forgot" className="text-white underline underline-offset-4">What to do</Link>}
    </AuthShell>
  )
}
