import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Profile' }

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()

  return (
    <div className="min-h-screen bg-brand-black py-12 md:py-16">
      <div className="container-store max-w-2xl">
        <h1 className="heading-md text-white mb-10">My Profile</h1>
        <div className="glass-card p-8 space-y-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-brand-red/10 flex items-center justify-center text-3xl">
              🧑‍🎤
            </div>
            <div>
              <p className="font-display font-bold text-white text-lg">{profile?.full_name ?? user.email}</p>
              <p className="text-sm text-white/40">{user.email}</p>
              {profile?.role === 'admin' && (
                <span className="badge-hot text-xs mt-1 inline-block">Admin</span>
              )}
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Full Name</p>
              <p className="text-white text-sm">{profile?.full_name ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Phone</p>
              <p className="text-white text-sm">{profile?.phone ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Member Since</p>
              <p className="text-white text-sm">{profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'}</p>
            </div>
          </div>
          <a href="/orders" className="btn-outline text-sm py-3 px-6 inline-flex">View My Orders →</a>
        </div>
      </div>
    </div>
  )
}
