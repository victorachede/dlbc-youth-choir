'use client'

import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import Page from '@/components/Page'
import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon, Loading03Icon } from '@hugeicons/core-free-icons'
import { submitApplication } from './actions'

const VOICE_PARTS = ['Soprano', 'Alto', 'Tenor', 'Bass', 'Not sure yet']
const BRANCHES = ['Makurdi', 'Guma', 'Konshisha', 'Wannune', 'Oju', 'Otukpo']

export default function JoinForm({ branchFromUrl }: { branchFromUrl?: string }) {
  const initialBranch = branchFromUrl && (BRANCHES as string[]).includes(branchFromUrl) ? branchFromUrl : ''

  const [form, setForm] = useState({ name: '', phone: '', email: '', branch: initialBranch, voicePart: '', experience: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [voicePartError, setVoicePartError] = useState(false)
  const [branchError, setBranchError] = useState(false)
  const [website, setWebsite] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.branch) {
      setBranchError(true)
      return
    }
    if (!form.voicePart) {
      setVoicePartError(true)
      return
    }
    setSubmitting(true)
    setError('')
    const res = await submitApplication({ ...form, website })
    setSubmitting(false)
    if (!res.ok) {
      setError(res.error ?? 'Something went wrong.')
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <>
        <Nav />
        <main className="flex-1 flex items-center justify-center px-6 pt-24">
          <Reveal>
            <div className="text-center max-w-md">
              <div className="w-14 h-14 rounded-full border border-blue/40 flex items-center justify-center mx-auto mb-6">
                <HugeiconsIcon icon={Tick02Icon} size={22} className="text-blue" />
              </div>
              <h1 className="font-display text-2xl text-ink mb-3">Application Received</h1>
              <p className="text-ink-muted text-[15px] leading-relaxed">
                Thank you, {form.name.split(' ')[0] || 'friend'}. Someone from the choir leadership team will
                reach out to you soon. We&apos;re excited to welcome you in.
              </p>
            </div>
          </Reveal>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <Page first="Add your" second="voice." note="Trained or untrained, every voice is welcome. What matters is a heart for worship.">
          <Reveal delay={0.15}>
            <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div>
                <label className="block text-[13px] text-white/60 mb-2">Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 text-[16px] text-white outline-none focus:border-white/60 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] text-white/60 mb-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 text-[16px] text-white outline-none focus:border-white/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-white/60 mb-2">Email (optional)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 text-[16px] text-white outline-none focus:border-white/60 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] text-white/60 mb-2">Branch</label>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Branch">
                  {BRANCHES.map((b) => {
                    const active = form.branch === b
                    return (
                      <button
                        key={b}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => { setForm({ ...form, branch: b }); setBranchError(false) }}
                        className={`px-5 py-3 rounded-full text-[14px] border transition-colors ${
                          active
                            ? 'bg-ink border-ink text-[#0A0C11]'
                            : 'bg-white/[0.04] border-white/10 text-white/70 hover:border-white/40'
                        }`}
                      >
                        {b}
                      </button>
                    )
                  })}
                </div>
                {branchError && (
                  <p className="text-[12px] text-red mt-2">Please select a branch.</p>
                )}
              </div>

              <div>
                <label className="block text-[13px] text-white/60 mb-2">Voice Part</label>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Voice Part">
                  {VOICE_PARTS.map((v) => {
                    const active = form.voicePart === v
                    return (
                      <button
                        key={v}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => { setForm({ ...form, voicePart: v }); setVoicePartError(false) }}
                        className={`px-5 py-3 rounded-full text-[14px] border transition-colors ${
                          active
                            ? 'bg-ink border-ink text-[#0A0C11]'
                            : 'bg-white/[0.04] border-white/10 text-white/70 hover:border-white/40'
                        }`}
                      >
                        {v}
                      </button>
                    )
                  })}
                </div>
                {voicePartError && (
                  <p className="text-[12px] text-red mt-2">Please select a voice part.</p>
                )}
              </div>

              <div>
                <label className="block text-[13px] text-white/60 mb-2">Musical Experience (optional)</label>
                <input
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  placeholder="e.g. sang in school choir, no formal training, plays piano"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 text-[16px] text-white outline-none focus:border-white/60 transition-colors placeholder:text-ink-dim"
                />
              </div>

              <div>
                <label className="block text-[13px] text-white/60 mb-2">Why do you want to join? (optional)</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 text-[16px] text-white outline-none focus:border-white/60 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 bg-ink text-[#0A0C11] text-[15px] font-medium px-6 py-4 rounded-full hover:brightness-90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <HugeiconsIcon icon={Loading03Icon} size={14} className="animate-spin" /> Submitting...
                  </>
                ) : (
                  'Submit Application'
                )}
              </button>
            </form>
          </Reveal>
    </Page>
  )
}
