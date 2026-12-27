import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/admin/AuthShell'
import LoginForm from './LoginForm'

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <AuthShell title="Welcome back." note="Sign in to the choir dashboard.">
      <LoginForm />
      <p className="mt-6 text-[14px]"><Link href="/forgot" className="text-white underline underline-offset-4">Forgot password?</Link></p>
    </AuthShell>
  )
}
