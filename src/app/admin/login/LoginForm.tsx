'use client'

import { useActionState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Loading03Icon, Mail01Icon, LockPasswordIcon } from '@hugeicons/core-free-icons'
import AuthField from '@/components/admin/AuthField'
import { signIn } from '../actions'

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, undefined)

  return (
    <form noValidate action={formAction} className="flex flex-col gap-5">
      <AuthField label="Email" icon={Mail01Icon} required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
      <AuthField label="Password" icon={LockPasswordIcon} required type="password" name="password" autoComplete="current-password" placeholder="Your password" />

      {state?.error && <p className="text-[13px] text-red">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 bg-ink text-[#0A0C11] text-[15px] font-medium px-6 py-4 rounded-full hover:brightness-90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {pending ? (
          <>
            <HugeiconsIcon icon={Loading03Icon} size={14} className="animate-spin" /> Signing in...
          </>
        ) : (
          'Sign in'
        )}
      </button>
    </form>
  )
}
