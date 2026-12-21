import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

// Signed in AND listed in choir_admins (the Supabase project is shared with
// another app, so being signed in alone isn't enough).
export async function isAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return false
  const { data } = await supabase.from('choir_admins').select('user_id').eq('user_id', user.id).maybeSingle()
  return !!data
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login')
}
