import type { Metadata } from 'next'
import { requireAdmin } from '@/lib/admin-auth'
import { signOut } from '../actions'
import AdminTabs from '@/components/admin/AdminTabs'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin()

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-surface px-6 py-4 flex items-center justify-between">
        <p className="font-display text-[15px] text-ink">Choir Admin</p>
        <a href="/qr" className="ml-auto mr-5 text-[13px] text-ink-muted hover:text-ink">QR code</a>
        <form action={signOut}>
          <button className="text-[13px] text-ink-muted hover:text-ink transition-colors">Sign Out</button>
        </form>
      </header>
      <AdminTabs />
      <main className="max-w-4xl mx-auto px-6 py-10">{children}</main>
    </div>
  )
}
