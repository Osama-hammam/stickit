import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Admin — Customers' }
export default async function AdminCustomersPage() {
  const supabase = await createClient()
  const { data: customers } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(100)
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="heading-md text-white">Customers</h1>
        <span className="badge-hot">{customers?.length ?? 0} total</span>
      </div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/5"><tr>{['Name','Email','Phone','Role','Joined'].map(h=><th key={h} className="text-left px-5 py-3.5 text-xs text-white/30 uppercase tracking-wider font-semibold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-white/[0.04]">
              {customers?.map(c=>(
                <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4 font-display font-bold text-white">{c.full_name ?? '—'}</td>
                  <td className="px-5 py-4 text-white/50">{c.email}</td>
                  <td className="px-5 py-4 text-white/50">{c.phone ?? '—'}</td>
                  <td className="px-5 py-4"><span className={`text-xs px-2.5 py-1 rounded-full font-bold ${c.role === 'admin' ? 'bg-brand-red/10 text-brand-red' : 'bg-white/5 text-white/40'}`}>{c.role}</span></td>
                  <td className="px-5 py-4 text-white/30 text-xs">{new Date(c.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
