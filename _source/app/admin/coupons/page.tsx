import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Admin — Coupons' }
export default async function AdminCouponsPage() {
  const supabase = await createClient()
  const { data: coupons } = await supabase.from('coupons').select('*').order('created_at', { ascending: false })
  return (
    <div>
      <div className="flex items-center justify-between mb-8"><h1 className="heading-md text-white">Coupons</h1><span className="badge-hot">{coupons?.length ?? 0} total</span></div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/5"><tr>{['Code','Discount','Usage','Limit','Active','Expires'].map(h=><th key={h} className="text-left px-5 py-3.5 text-xs text-white/30 uppercase tracking-wider font-semibold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-white/[0.04]">
              {coupons?.map(c=>(
                <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-brand-red">{c.code}</td>
                  <td className="px-5 py-4 font-display font-black text-white">{c.discount_percentage}%</td>
                  <td className="px-5 py-4 text-white/50">{c.usage_count}</td>
                  <td className="px-5 py-4 text-white/50">{c.usage_limit ?? '∞'}</td>
                  <td className="px-5 py-4"><span className={`text-xs px-2.5 py-1 rounded-full font-bold ${c.active ? 'bg-green-400/10 text-green-400' : 'bg-white/5 text-white/25'}`}>{c.active ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-5 py-4 text-white/30 text-xs">{c.expires_at ? new Date(c.expires_at).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
