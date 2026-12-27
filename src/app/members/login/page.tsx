import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/admin/AuthShell'
import MemberForm from '../MemberForm'

export const metadata: Metadata = { title: 'Member sign in', robots: { index: false } }

export default function Page() {
  return (
    <AuthShell title="Members only." note="Sign in to get sheet music and practice tracks.">
      <MemberForm mode="login" />
      <p className="mt-6 text-[14px] text-white/60">New here? <Link href="/members/signup" className="text-white underline underline-offset-4">Create an account</Link></p>
    </AuthShell>
  )
}
