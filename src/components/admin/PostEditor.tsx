/* eslint-disable @next/next/no-img-element */
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { upload } from '@vercel/blob/client'
import Chips from '@/components/Chips'
import { ART, type Post } from '@/lib/blog'
import { savePost } from '@/app/admin/(dashboard)/blog/actions'

const ROLES = ['Soprano', 'Alto', 'Tenor', 'Bass', 'Instrumentalist', 'Choir leader']
const field = 'w-full bg-surface border border-border rounded-2xl px-4 py-3.5 text-[16px] text-ink outline-none focus:border-blue'
const label = 'block text-[13px] text-ink-muted mb-2'

export default function PostEditor({ post }: { post?: Post }) {
  const router = useRouter()
  const [f, setF] = useState({
    title: post?.title ?? '', blurb: post?.blurb ?? '', body: post?.body ?? '', tag: post?.tag ?? '',
    art: post?.art ?? 'singers', photoUrl: post?.photo_url ?? '', writerName: post?.writer_name ?? '', writerRole: post?.writer_role ?? '',
  })
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }))

  async function choosePhoto(file?: File) {
    if (!file) return
    if (file.size > 8 * 1024 * 1024) return setError('That photo is over 8 MB. Choose a smaller one.')
    setError('')
    setBusy('Uploading photo...')
    try {
      const blob = await upload(file.name, file, { access: 'public', handleUploadUrl: '/api/admin/upload' })
      setF((v) => ({ ...v, photoUrl: blob.url }))
    } catch {
      setError('The photo did not upload. Use a JPG, PNG or WebP and try again.')
    } finally {
      setBusy('')
    }
  }

  async function save(publish: boolean) {
    setError('')
    setBusy(publish ? 'Publishing...' : 'Saving...')
    const res = await savePost({ ...f, id: post?.id, publish }).catch(() => ({ error: 'It did not save. Try again.' }))
    setBusy('')
    if (res.error) return setError(res.error)
    router.push('/admin/blog')
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-5">
      <div><span className={label}>Title</span><input value={f.title} onChange={set('title')} aria-label="Title" className={field} /></div>
      <div><span className={label}>One line under the title</span><input value={f.blurb} onChange={set('blurb')} aria-label="Summary" className={field} /></div>
      <div>
        <span className={label}>The post</span>
        <textarea value={f.body} onChange={set('body')} aria-label="The post" rows={14} className={`${field} leading-relaxed resize-none`} />
        <p className="text-[12px] text-ink-dim mt-2">Leave a blank line between paragraphs. Start a line with ## for a heading, or &gt; for a line to pull out.</p>
      </div>
      <div><span className={label}>Topic (e.g. Testimony, Rehearsal)</span><input value={f.tag} onChange={set('tag')} aria-label="Topic" className={field} /></div>
      <div><span className={label}>Writer’s name</span><input value={f.writerName} onChange={set('writerName')} aria-label="Writer’s name" className={field} /></div>
      <Chips label="Writer’s part" name="role" options={ROLES} value={f.writerRole} onChange={(writerRole) => setF((v) => ({ ...v, writerRole }))} />

      <div>
        <span className={label}>Drawing</span>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-72 overflow-y-auto rounded-2xl border border-border p-2">
          {ART.map((a) => (
            <button key={a} type="button" aria-label={a} aria-pressed={f.art === a && !f.photoUrl} onClick={() => setF((v) => ({ ...v, art: a, photoUrl: '' }))}
              className={`rounded-xl bg-white p-1 border-4 ${f.art === a && !f.photoUrl ? 'border-blue' : 'border-transparent'}`}>
              <img src={`/illustrations/${a}.svg`} alt="" loading="lazy" className="w-full aspect-square object-contain" />
            </button>
          ))}
        </div>
      </div>
      <div>
        <span className={label}>Or your own photo (it replaces the drawing)</span>
        {f.photoUrl && <img src={f.photoUrl} alt="" className="w-full max-h-64 object-cover rounded-2xl mb-3" />}
        <div className="flex flex-wrap gap-2">
          <label className="cursor-pointer rounded-full bg-ink text-[#0A0C11] text-[13px] px-5 py-2.5">
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { choosePhoto(e.target.files?.[0]); e.target.value = '' }} />
            {f.photoUrl ? 'Change photo' : 'Choose photo'}
          </label>
          {f.photoUrl && <button type="button" onClick={() => setF((v) => ({ ...v, photoUrl: '' }))} className="rounded-full border border-border text-[13px] text-ink-muted px-5 py-2.5">Use the drawing</button>}
        </div>
      </div>

      {error && <p className="text-[13px] text-red">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled={!!busy} onClick={() => save(true)} className="rounded-full bg-ink text-[#0A0C11] text-[14px] font-medium px-7 py-3.5 disabled:opacity-60">{post?.published ? 'Save changes' : 'Publish'}</button>
        <button type="button" disabled={!!busy} onClick={() => save(false)} className="rounded-full border border-border text-[14px] text-ink px-7 py-3.5 disabled:opacity-60">{post?.published ? 'Unpublish' : 'Save draft'}</button>
        {busy && <span className="text-[13px] text-ink-muted">{busy}</span>}
      </div>
    </div>
  )
}
