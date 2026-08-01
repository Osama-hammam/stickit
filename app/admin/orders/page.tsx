import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Orders' }

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-[#FFEA00] text-black border-2 border-black',
  processing: 'bg-blue-400 text-black border-2 border-black',
  shipped:    'bg-purple-400 text-white border-2 border-black',
  delivered:  'bg-[#00FF88] text-black border-2 border-black',
  cancelled:  'bg-red text-white border-2 border-black',
}

export default async function AdminOrdersPage() {
  const supabase = await createClient()
  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(count)')
    .order('created_at', { ascending: false })
    .limit(100)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase">Orders</h1>
        <span className="badge badge-sale shadow-none bg-red text-white text-sm py-2 px-4">{orders?.length ?? 0} TOTAL</span>
      </div>
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-4 border-black bg-[#FFEA00]">
              <tr>
                {['#', 'Customer', 'Phone', 'City', 'Total', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-sm text-black uppercase tracking-wider font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10">
              {orders?.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 font-mono text-sm text-black/60 font-bold">#{order.id.slice(0,8).toUpperCase()}</td>
                  <td className="px-5 py-4 font-display font-bold text-black text-lg">{order.customer_name}</td>
                  <td className="px-5 py-4 text-black font-bold">{order.phone}</td>
                  <td className="px-5 py-4 text-black/70 font-bold uppercase">{order.city}</td>
                  <td className="px-5 py-4 font-display font-black text-black text-xl">{formatPrice(order.total)}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-3 py-1.5 font-black uppercase tracking-wider ${STATUS_COLORS[order.status] ?? ''}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-black/60 text-sm font-bold">{new Date(order.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
