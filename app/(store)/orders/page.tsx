import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Orders' }

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-400/10 text-yellow-400 border-yellow-400/20',
  processing: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  shipped:    'bg-purple-400/10 text-purple-400 border-purple-400/20',
  delivered:  'bg-green-400/10 text-green-400 border-green-400/20',
  cancelled:  'bg-red-400/10 text-red-400 border-red-400/20',
}

export default async function OrdersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(*, product:products(name, product_images(*)))')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-brand-black py-12 md:py-16">
      <div className="container-store">
        <h1 className="heading-md text-white mb-10">My Orders</h1>
        {!orders?.length ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4 opacity-20">📦</div>
            <p className="font-display font-bold text-white text-xl mb-3">No orders yet</p>
            <a href="/shop" className="btn-red px-8 py-4">Start Shopping</a>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="glass-card p-6">
                <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                  <div>
                    <p className="text-xs text-white/30 mb-1">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="text-xs text-white/25">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full border font-display font-bold capitalize ${STATUS_COLORS[order.status] ?? ''}`}>
                      {order.status}
                    </span>
                    <span className="font-display font-black text-white">{formatPrice(order.total)}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {order.order_items?.map((item: any) => (
                    <span key={item.id} className="text-xs px-3 py-1.5 bg-white/5 rounded-lg text-white/50">
                      {item.product?.name} ×{item.quantity}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
