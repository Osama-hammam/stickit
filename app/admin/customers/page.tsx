import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Customers' }

export default async function AdminCustomersPage() {
  const supabase = await createClient()
  const { data: customers } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(100)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase">Customers</h1>
        <span className="badge badge-sale shadow-none bg-red text-white text-sm py-2 px-4">{customers?.length ?? 0} TOTAL</span>
      </div>
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-4 border-black bg-[#FFEA00]">
              <tr>
                {['Name','Email','Phone','Role','Joined'].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-sm text-black uppercase tracking-wider font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10">
              {customers?.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 font-display font-bold text-black text-lg">{c.full_name ?? '—'}</td>
                  <td className="px-5 py-4 text-black font-bold">{c.email}</td>
                  <td className="px-5 py-4 text-black/70 font-bold">{c.phone ?? '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-3 py-1.5 font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000] ${c.role === 'admin' ? 'bg-red text-white' : 'bg-white text-black'}`}>
                      {c.role}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-black/60 text-sm font-bold">{new Date(c.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
