import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { currentMember } from '@/lib/member-auth'
import AuthShell from '@/components/admin/AuthShell'
import MemberForm from '../MemberForm'

export const metadata: Metadata = { title: 'Member sign in', robots: { index: false } }

export default async function Page() {
  if (await currentMember()) redirect('/members/me')
  return (
    <AuthShell title="Members only." note="Sign in to get sheet music and practice tracks.">
      <MemberForm mode="login" />
      <p className="mt-6 text-[14px]"><Link href="/forgot" className="text-white underline underline-offset-4">Forgot password?</Link></p>
      <p className="mt-3 text-[14px] text-white/60">New here? <Link href="/members/signup" className="text-white underline underline-offset-4">Create an account</Link></p>
      <p className="mt-3 text-[14px] text-white/60">Choir leader? <Link href="/admin/login" className="text-white underline underline-offset-4">Open the dashboard</Link></p>
    </AuthShell>
  )
}
