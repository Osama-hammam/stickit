import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Orders' }

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-400/10 text-yellow-400',
  processing: 'bg-blue-400/10 text-blue-400',
  shipped:    'bg-purple-400/10 text-purple-400',
  delivered:  'bg-green-400/10 text-green-400',
  cancelled:  'bg-red-400/10 text-red-400',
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
        <h1 className="heading-md text-white">Orders</h1>
        <span className="badge-hot">{orders?.length ?? 0} total</span>
      </div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/5">
              <tr>
                {['#', 'Customer', 'Phone', 'City', 'Total', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs text-white/30 uppercase tracking-wider font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {orders?.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-white/40">#{order.id.slice(0,8).toUpperCase()}</td>
                  <td className="px-5 py-4 font-display font-bold text-white">{order.customer_name}</td>
                  <td className="px-5 py-4 text-white/50">{order.phone}</td>
                  <td className="px-5 py-4 text-white/50">{order.city}</td>
                  <td className="px-5 py-4 font-display font-black text-white">{formatPrice(order.total)}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold capitalize ${STATUS_COLORS[order.status] ?? ''}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-white/30 text-xs">{new Date(order.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
