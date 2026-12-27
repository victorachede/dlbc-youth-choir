import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/admin/AuthShell'

export const metadata: Metadata = { title: 'Forgot password', robots: { index: false } }

export default function Page() {
  return (
    <AuthShell title="Forgot it?" note="No wahala. A choir leader can get you back in.">
      <ol className="list-decimal pl-5 flex flex-col gap-3 text-[15px] text-white/75">
        <li>Message a choir leader and say you can&apos;t sign in.</li>
        <li>They send you a link from the dashboard.</li>
        <li>Open it and choose a new password. It works once, for 24 hours.</li>
      </ol>
      <p className="mt-8 text-[14px] text-white/60">Remembered it? <Link href="/members/login" className="text-white underline underline-offset-4">Sign in</Link></p>
    </AuthShell>
  )
}
