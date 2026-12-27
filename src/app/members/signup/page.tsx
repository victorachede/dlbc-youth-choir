import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/admin/AuthShell'
import MemberForm from '../MemberForm'

export const metadata: Metadata = { title: 'Create a member account', robots: { index: false } }

export default function Page() {
  return (
    <AuthShell title="Join in." note="For choir members. A leader approves each account before it can see anything.">
      <MemberForm mode="signup" />
      <p className="mt-6 text-[14px] text-white/60">Already have one? <Link href="/members/login" className="text-white underline underline-offset-4">Sign in</Link></p>
    </AuthShell>
  )
}
