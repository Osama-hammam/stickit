'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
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
  pending:    'bg-[#FFEA00] text-black border-2 border-black',
  processing: 'bg-blue-400 text-black border-2 border-black',
  shipped:    'bg-purple-400 text-white border-2 border-black',
  delivered:  'bg-[#00FF88] text-black border-2 border-black',
  cancelled:  'bg-red text-white border-2 border-black',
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
    { label: 'Total Revenue',   value: formatPrice(stats.revenue), icon: TrendingUp, color: 'text-red', bg: 'bg-red text-white'   },
    { label: 'Total Orders',    value: stats.orders,               icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-500 text-white' },
    { label: 'Customers',       value: stats.customers,            icon: Users,        color: 'text-green-500', bg: 'bg-green-500 text-white' },
    { label: 'Products',        value: stats.products,             icon: Package,      color: 'text-purple-500', bg: 'bg-purple-500 text-white'  },
  ]

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase mb-8">Dashboard Overview</h1>
      
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <div key={i} className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] transition-all">
            <div className={`w-12 h-12 border-2 border-black shadow-[2px_2px_0px_#000] rounded-none ${card.bg} flex items-center justify-center mb-4`}>
              <card.icon size={24} strokeWidth={2.5} />
            </div>
            <p className="text-xs text-black/60 uppercase tracking-wider mb-1 font-bold">{card.label}</p>
            <p className="font-display font-black text-black text-4xl">{loading ? '—' : card.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6">
        <h3 className="font-display text-2xl text-black mb-6 flex items-center gap-2">
          <ArrowUpRight size={24} className="text-red" strokeWidth={3} /> REVENUE OVERVIEW
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={mockRevenue}>
            <defs>
              <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF0000" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#FF0000" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#000" opacity={0.1} />
            <XAxis dataKey="month" stroke="#000" tick={{ fill: '#000', fontSize: 12, fontWeight: 'bold' }} />
            <YAxis stroke="#000" tick={{ fill: '#000', fontSize: 12, fontWeight: 'bold' }} />
            <Tooltip contentStyle={{ background: '#fff', border: '4px solid #000', borderRadius: '0px', color: '#000', boxShadow: '4px 4px 0px #000', fontWeight: 'bold' }} />
            <Area type="monotone" dataKey="revenue" stroke="#000" strokeWidth={4} fill="url(#redGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Orders */}
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6">
        <h3 className="font-display text-2xl text-black mb-6 flex items-center gap-2">
          <Clock size={24} className="text-red" strokeWidth={3} /> RECENT ORDERS
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-4 border-black">
                {['Order', 'Customer', 'Date', 'Total', 'Status'].map((h) => (
                  <th key={h} className="text-left pb-4 text-sm text-black uppercase tracking-wider font-bold pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10">
              {loading ? (
                Array(5).fill(null).map((_, i) => (
                  <tr key={i}>
                    {Array(5).fill(null).map((_, j) => (
                      <td key={j} className="py-4 pr-4"><div className="skeleton h-4 w-24 bg-gray-200 border-none" /></td>
                    ))}
                  </tr>
                ))
              ) : recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 pr-4 font-mono text-sm text-black/60 font-bold">#{order.id.slice(0,8).toUpperCase()}</td>
                  <td className="py-4 pr-4 text-black font-bold">{order.customer_name}</td>
                  <td className="py-4 pr-4 text-black/60 text-sm font-bold">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="py-4 pr-4 font-display font-bold text-xl text-black">{formatPrice(order.total)}</td>
                  <td className="py-4 pr-4">
                    <span className={`text-xs px-3 py-1.5 font-black uppercase tracking-wider ${STATUS_COLORS[order.status] ?? ''}`}>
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
