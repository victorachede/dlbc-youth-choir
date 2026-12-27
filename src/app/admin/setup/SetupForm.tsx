'use client'

import { useActionState } from 'react'
import { Key01Icon, Mail01Icon, LockPasswordIcon } from '@hugeicons/core-free-icons'
import AuthField from '@/components/admin/AuthField'
import { createFirstAdmin } from '../actions'

export default function SetupForm() {
  const [state, action, pending] = useActionState(createFirstAdmin, undefined)
  return (
    <form noValidate action={action} className="flex flex-col gap-5">
      <AuthField label="Setup code" icon={Key01Icon} required name="code" autoComplete="off" />
      <AuthField label="Your email" icon={Mail01Icon} required type="email" name="email" autoComplete="email" />
      <AuthField label="Password (10+ characters)" icon={LockPasswordIcon} required type="password" name="password" autoComplete="new-password" />
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="mt-2 bg-ink text-[#0A0C11] text-[15px] font-medium px-6 py-4 rounded-full hover:brightness-90 disabled:opacity-60">
        {pending ? 'Creating...' : 'Create admin'}
      </button>
    </form>
  )
}
