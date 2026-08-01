import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import {
  LayoutDashboard, Package, ShoppingBag, Users, Tag, Star, Settings, LogOut
} from 'lucide-react'
import StickitLogo from '@/components/StickitLogo'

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
    <div className="min-h-screen bg-brand-black flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col bg-[#0F0F0F] border-r border-white/5 fixed inset-y-0 left-0 z-40">
        <div className="p-6 border-b border-white/5">
          <Link href="/"><StickitLogo size="sm" /></Link>
          <p className="text-xs text-white/25 mt-1">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all group font-display font-semibold"
            >
              <item.icon size={16} className="group-hover:text-brand-red transition-colors" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-brand-red/10 flex items-center justify-center text-sm">👤</div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.email}</p>
              <p className="text-[10px] text-brand-red">Administrator</p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 text-xs text-white/25 hover:text-white transition-colors">
            <LogOut size={13} /> Back to Store
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-60 min-h-screen">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b border-white/5 bg-[#0F0F0F]">
          <Link href="/"><StickitLogo size="sm" /></Link>
          <div className="flex gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="p-2 text-white/50 hover:text-white transition-colors">
                <item.icon size={16} />
              </Link>
            ))}
          </div>
        </div>
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  )
}
