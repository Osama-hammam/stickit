import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Coupons' }

export default async function AdminCouponsPage() {
  const supabase = await createClient()
  const { data: coupons } = await supabase.from('coupons').select('*').order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase">Coupons</h1>
        <span className="badge badge-sale shadow-none bg-red text-white text-sm py-2 px-4">{coupons?.length ?? 0} TOTAL</span>
      </div>
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-4 border-black bg-[#FFEA00]">
              <tr>
                {['Code','Discount','Usage','Limit','Active','Expires'].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-sm text-black uppercase tracking-wider font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10">
              {coupons?.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-red text-lg uppercase">{c.code}</td>
                  <td className="px-5 py-4 font-display font-black text-black text-xl">{c.discount_percentage}%</td>
                  <td className="px-5 py-4 text-black font-bold text-lg">{c.usage_count}</td>
                  <td className="px-5 py-4 text-black/70 font-bold text-lg">{c.usage_limit ?? '∞'}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-3 py-1.5 font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000] ${c.active ? 'bg-[#00FF88] text-black' : 'bg-gray-200 text-black/50'}`}>
                      {c.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-black/60 text-sm font-bold">{c.expires_at ? new Date(c.expires_at).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
