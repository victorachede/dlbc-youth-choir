'use client'

import { useActionState, useState } from 'react'
import { LockPasswordIcon } from '@hugeicons/core-free-icons'
import AuthField from '@/components/admin/AuthField'
import { setNewPassword } from '../actions'

export default function ResetForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(setNewPassword.bind(null, token), undefined)
  const [password, setPassword] = useState('')
  return (
    <form noValidate action={action} className="flex flex-col gap-4">
      <AuthField label="New password" icon={LockPasswordIcon} type="password" name="password" autoComplete="new-password" value={password} onChange={(e: { target: { value: string } }) => setPassword(e.target.value)} />
      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}
      <button disabled={pending} className="mt-2 bg-ink text-[#0A0C11] text-[15px] font-medium px-6 py-4 rounded-full disabled:opacity-60">{pending ? 'Saving...' : 'Save and sign in'}</button>
    </form>
  )
}
