import type { Metadata } from 'next'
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
    </AuthShell>
  )
}
