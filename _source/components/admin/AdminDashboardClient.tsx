'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'
import { TrendingUp, ShoppingBag, Users, Package, ArrowUpRight, Clock } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

const mockRevenue = [
  { month: 'Jan', revenue: 4200 }, { month: 'Feb', revenue: 6800 },
  { month: 'Mar', revenue: 5400 }, { month: 'Apr', revenue: 9200 },
  { month: 'May', revenue: 11000 },{ month: 'Jun', revenue: 8600 },
  { month: 'Jul', revenue: 13500 },
]

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-400/10 text-yellow-400',
  processing: 'bg-blue-400/10 text-blue-400',
  shipped:    'bg-purple-400/10 text-purple-400',
  delivered:  'bg-green-400/10 text-green-400',
  cancelled:  'bg-red-400/10 text-red-400',
}

export default function AdminDashboardClient() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, customers: 0, products: 0 })
  const [recentOrders, setRecentOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const [ordersRes, customersRes, productsRes] = await Promise.all([
        supabase.from('orders').select('total, status, customer_name, created_at, id').order('created_at', { ascending: false }).limit(50),
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('products').select('id', { count: 'exact', head: true }),
      ])
      const orders = ordersRes.data ?? []
      const totalRevenue = orders.reduce((s, o) => s + (o.total ?? 0), 0)
      setStats({
        revenue: totalRevenue,
        orders: orders.length,
        customers: customersRes.count ?? 0,
        products: productsRes.count ?? 0,
      })
      setRecentOrders(orders.slice(0, 8))
      setLoading(false)
    }
    load()
  }, [])

  const statCards = [
    { label: 'Total Revenue',   value: formatPrice(stats.revenue), icon: TrendingUp, color: 'text-brand-red',   bg: 'bg-brand-red/10'   },
    { label: 'Total Orders',    value: stats.orders,               icon: ShoppingBag, color: 'text-blue-400',   bg: 'bg-blue-400/10'    },
    { label: 'Customers',       value: stats.customers,            icon: Users,        color: 'text-green-400',  bg: 'bg-green-400/10'   },
    { label: 'Products',        value: stats.products,             icon: Package,      color: 'text-purple-400', bg: 'bg-purple-400/10'  },
  ]

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <div key={i} className="glass-card p-5 hover:border-brand-red/20 transition-colors">
            <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
              <card.icon size={18} className={card.color} />
            </div>
            <p className="text-xs text-white/40 uppercase tracking-wider mb-1">{card.label}</p>
            <p className="font-display font-black text-white text-2xl">{loading ? '—' : card.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="glass-card p-6">
        <h3 className="font-display font-bold text-white mb-6 flex items-center gap-2">
          <ArrowUpRight size={16} className="text-brand-red" /> Revenue Overview
        </h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={mockRevenue}>
            <defs>
              <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF2D2D" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#FF2D2D" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 11 }} />
            <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid rgba(255,45,45,0.2)', borderRadius: '12px', color: '#fff' }} />
            <Area type="monotone" dataKey="revenue" stroke="#FF2D2D" strokeWidth={2} fill="url(#redGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Orders */}
      <div className="glass-card p-6">
        <h3 className="font-display font-bold text-white mb-5 flex items-center gap-2">
          <Clock size={16} className="text-brand-red" /> Recent Orders
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['Order', 'Customer', 'Date', 'Total', 'Status'].map((h) => (
                  <th key={h} className="text-left pb-3 text-xs text-white/30 uppercase tracking-wider font-semibold pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {loading ? (
                Array(5).fill(null).map((_, i) => (
                  <tr key={i}>
                    {Array(5).fill(null).map((_, j) => (
                      <td key={j} className="py-3 pr-4"><div className="skeleton h-4 w-24" /></td>
                    ))}
                  </tr>
                ))
              ) : recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 pr-4 font-mono text-xs text-white/40">#{order.id.slice(0,8).toUpperCase()}</td>
                  <td className="py-3 pr-4 text-white font-medium">{order.customer_name}</td>
                  <td className="py-3 pr-4 text-white/40 text-xs">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="py-3 pr-4 font-display font-bold text-white">{formatPrice(order.total)}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold capitalize ${STATUS_COLORS[order.status] ?? ''}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
