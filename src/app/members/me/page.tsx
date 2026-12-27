import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import Page, { card, ghost } from '@/components/Page'
import { currentMember } from '@/lib/member-auth'
import { memberSignOut } from '@/app/members/actions'
import ProfileForm from './ProfileForm'

export const metadata: Metadata = { title: 'My profile', robots: { index: false } }
export const dynamic = 'force-dynamic'

export default async function ProfilePage() {
  const member = await currentMember()
  if (!member) redirect('/members/login')
  const leader = member.status === 'approved' && member.is_leader
  return (
    <Page first="My" second="profile." note={member.name}>
      {leader ? (
        <ProfileForm handle={member.handle ?? ''} role={member.role ?? ''} />
      ) : (
        <p className={`${card} p-5 text-[15px] text-white/70`}>
          {member.status !== 'approved'
            ? 'A choir leader needs to approve your account first.'
            : 'Are you a choir leader? Ask the Choir Master to mark your account, then come back here to add your role.'}
        </p>
      )}
      <div className="flex flex-wrap gap-3 mt-10">
        {member.status === 'approved' && <Link href="/materials" className={ghost}>Materials</Link>}
        <form action={memberSignOut}><button className={ghost}>Sign out</button></form>
      </div>
    </Page>
  )
}
