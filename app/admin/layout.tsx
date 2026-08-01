import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import {
  LayoutDashboard, Package, ShoppingBag, Users, Tag, Star, Settings, LogOut
} from 'lucide-react'

const navItems = [
  { href: '/admin',           icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/products',  icon: Package,         label: 'Products'  },
  { href: '/admin/orders',    icon: ShoppingBag,     label: 'Orders'    },
  { href: '/admin/customers', icon: Users,           label: 'Customers' },
  { href: '/admin/coupons',   icon: Tag,             label: 'Coupons'   },
  { href: '/admin/reviews',   icon: Star,            label: 'Reviews'   },
  { href: '/admin/settings',  icon: Settings,        label: 'Settings'  },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/')

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-black border-r-4 border-black fixed inset-y-0 left-0 z-40">
        <div className="p-6 border-b-2 border-white/20">
          <Link href="/" className="font-display text-white text-4xl tracking-widest drop-shadow-[2px_2px_0px_#FF0000]">STICKIT</Link>
          <p className="text-xs text-white/50 mt-1 font-body font-bold uppercase tracking-widest">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-4 px-4 py-3 border-2 border-transparent text-sm text-white/70 hover:text-black hover:bg-[#FFEA00] hover:border-white transition-all group font-body font-bold uppercase"
            >
              <item.icon size={18} className="group-hover:text-black transition-colors" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t-2 border-white/20">
          <div className="flex items-center gap-3 mb-4 p-2 border-2 border-white/20">
            <div className="w-10 h-10 bg-red flex items-center justify-center text-white font-display text-xl shadow-[2px_2px_0px_#FFEA00]">A</div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.email}</p>
              <p className="text-[10px] text-[#FFEA00] uppercase tracking-wider font-black">Administrator</p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 text-xs font-bold text-white/50 hover:text-white transition-colors uppercase">
            <LogOut size={14} /> Back to Store
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-64 min-h-screen border-l-4 border-black">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b-4 border-black bg-black">
          <Link href="/" className="font-display text-white text-2xl tracking-widest drop-shadow-[2px_2px_0px_#FF0000]">STICKIT</Link>
          <div className="flex gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="p-2 text-white/50 hover:text-[#FFEA00] transition-colors">
                <item.icon size={20} />
              </Link>
            ))}
          </div>
        </div>
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  )
}
