'use client'

import { useActionState, useState } from 'react'
import { Mail01Icon, LockPasswordIcon, UserIcon, CallIcon } from '@hugeicons/core-free-icons'
import AuthField from '@/components/admin/AuthField'
import { BRANCHES, VOICES } from '@/lib/choir'
import { memberSignIn, memberSignUp } from './actions'

const select = 'w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-[16px] outline-none focus:border-white/60 [color-scheme:dark]'

export default function MemberForm({ mode }: { mode: 'login' | 'signup' }) {
  const signup = mode === 'signup'
  const [state, action, pending] = useActionState(signup ? memberSignUp : memberSignIn, undefined)
  // Held here so a refused form keeps what was typed.
  const [f, setF] = useState({ name: '', phone: '', email: '', branch: '', voicePart: '', password: '' })
  const bind = (k: keyof typeof f) => ({ name: k, value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }), required: true })

  return (
    <form action={action} className="flex flex-col gap-4">
      {signup && (
        <>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <AuthField label="Full name" icon={UserIcon} autoComplete="name" {...bind('name')} />
          <AuthField label="Phone" icon={CallIcon} type="tel" autoComplete="tel" {...bind('phone')} />
        </>
      )}
      <AuthField label="Email" icon={Mail01Icon} type="email" autoComplete="email" {...bind('email')} />
      <AuthField label="Password" icon={LockPasswordIcon} type="password" autoComplete={signup ? 'new-password' : 'current-password'} {...bind('password')} />
      {signup && (
        <div className="grid grid-cols-2 gap-3">
          {([['branch', 'Branch', BRANCHES], ['voicePart', 'Voice part', VOICES]] as const).map(([k, label, options]) => (
            <label key={k} className="block">
              <span className="block text-[13px] text-white/60 mb-2">{label}</span>
              <select {...bind(k)} className={select}>
                <option value="">Choose</option>
                {options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>
      )}
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="mt-2 bg-ink text-[#0A0C11] text-[15px] font-medium px-6 py-4 rounded-full hover:brightness-90 disabled:opacity-60">
        {pending ? 'One moment...' : signup ? 'Create account' : 'Sign in'}
      </button>
    </form>
  )
}
