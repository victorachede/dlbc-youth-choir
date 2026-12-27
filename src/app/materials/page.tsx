import type { Metadata } from 'next'
import Page, { card, ghost } from '@/components/Page'
import { redirect } from 'next/navigation'
import { currentMember, canSeeMaterials } from '@/lib/member-auth'
import { memberSignOut } from '@/app/members/actions'
import AudioPlayer from '@/components/AudioPlayer'
import { getDb } from '@/lib/db'
import { HugeiconsIcon } from '@hugeicons/react'
import { File02Icon, MusicNote01Icon, Download04Icon } from '@hugeicons/core-free-icons'

export const metadata: Metadata = {
  title: 'Materials',
  description:
    'Sheet music and practice audio tracks for DLBC Youth Choir Makurdi members — everything you need to rehearse between services.',
}

type Material = {
  id: string
  title: string
  category: 'audio' | 'sheet_music'
  file_url: string
  uploaded_by: string | null
  created_at: string
}

export const dynamic = 'force-dynamic'

export default async function MaterialsPage() {
  const member = await currentMember()
  if (!(await canSeeMaterials())) {
    if (!member) redirect('/members/login')
    return (
      <Page first="Almost" second="there." note={`Thanks, ${member.name.split(' ')[0]}. A choir leader needs to approve your account. Check back soon.`}>
        <form action={memberSignOut}><button className={ghost}>Sign out</button></form>
      </Page>
    )
  }
  const db = getDb()
  const rows = db
    ? ((await db`select id, title, category, created_at, uploaded_by from materials order by created_at desc`) as Omit<Material, 'file_url'>[])
    : []
  const materials: Material[] = rows.map((m) => ({ ...m, file_url: `/materials/file/${m.id}` }))
  const sheetMusic = materials.filter((m) => m.category === 'sheet_music')
  const audioTracks = materials.filter((m) => m.category === 'audio')

  const empty = (icon: typeof File02Icon, text: string) => (
    <div className={`${card} flex items-center gap-4 p-5`}>
      <span className="w-11 h-11 shrink-0 rounded-full bg-white/10 flex items-center justify-center"><HugeiconsIcon icon={icon} size={20} /></span>
      <p className="text-[15px] text-white/65">{text}</p>
    </div>
  )
  const title = 'font-display font-semibold text-[28px] mb-5'

  return (
    <Page first="Practise" second="at home." note="Sheet music and practice tracks for members, between services.">
      <section>
        <h2 className={title}>Sheet music</h2>
        {sheetMusic.length === 0 ? empty(File02Icon, 'Nothing uploaded yet. Check back soon.') : (
          <ul className="flex flex-col gap-2.5">
            {sheetMusic.map((m) => (
              <li key={m.id}>
                <a href={m.file_url} target="_blank" rel="noopener noreferrer" className={`${card} flex items-center gap-4 p-5 hover:bg-white/[0.07]`}>
                  <HugeiconsIcon icon={File02Icon} size={20} />
                  <span className="flex-1 min-w-0">
                    <span className="block text-[16px]">{m.title}</span>
                    {m.uploaded_by && <span className="block text-[13px] text-white/50 mt-0.5">Uploaded by {m.uploaded_by}</span>}
                  </span>
                  <HugeiconsIcon icon={Download04Icon} size={18} className="text-white/60" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="mt-14">
        <h2 className={title}>Practice audio</h2>
        {audioTracks.length === 0 ? empty(MusicNote01Icon, 'No tracks yet. Check back soon.') : (
          <ul className="flex flex-col gap-2.5">
            {audioTracks.map((m) => (
              <li key={m.id} className={`${card} p-5`}>
                <p className="text-[16px]">{m.title}</p>
                {m.uploaded_by && <p className="text-[13px] text-white/50 mt-0.5">Uploaded by {m.uploaded_by}</p>}
                <div className="mt-3" />
                <AudioPlayer src={m.file_url} title={m.title} />
              </li>
            ))}
          </ul>
        )}
      </section>
      {member && <form action={memberSignOut} className="mt-14"><button className={ghost}>Sign out</button></form>}
    </Page>
  )
}
