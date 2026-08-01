import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Admin — Settings' }
export default async function AdminSettingsPage() {
  return (
    <div>
      <h1 className="heading-md text-white mb-8">Settings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="font-display font-bold text-white mb-5">Shipping Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Free Shipping Threshold (EGP)</label>
              <input defaultValue="500" className="input-base" />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Standard Shipping Cost (EGP)</label>
              <input defaultValue="50" className="input-base" />
            </div>
            <button className="btn-red py-3 px-6 text-sm">Save Changes</button>
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="font-display font-bold text-white mb-5">Store Info</h2>
          <div className="space-y-4">
            <div><label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Store Name</label><input defaultValue="Stickit" className="input-base" /></div>
            <div><label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Support Email</label><input defaultValue="hello@stickit.store" className="input-base" /></div>
            <button className="btn-red py-3 px-6 text-sm">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  )
}
