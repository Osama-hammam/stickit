'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { ShoppingBag, Heart, Search, Menu, X, User, ChevronDown } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useWishlistStore } from '@/lib/store/wishlistStore'
import { useSettingsStore } from '@/lib/store/settingsStore'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import StickitLogo from '@/components/StickitLogo'

const categories = [
  { label: 'Laptop', href: '/laptop-stickers' },
  { label: 'Gaming', href: '/gaming' },
  { label: 'Anime', href: '/anime' },
  { label: 'Cars', href: '/cars' },
  { label: 'Cute', href: '/cute' },
  { label: 'Packs', href: '/packs' },
  { label: 'Limited Edition', href: '/limited-edition' },
]

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false)
  const [mobileOpen, setMobileOpen]     = useState(false)
  const [searchOpen, setSearchOpen]     = useState(false)
  const [searchQuery, setSearchQuery]   = useState('')
  const [catOpen, setCatOpen]           = useState(false)
  const [user, setUser]                 = useState<{ email?: string; id?: string } | null>(null)
  const [isAdmin, setIsAdmin]           = useState(false)

  const itemCount             = useCartStore((s) => s.getItemCount())
  const wishlistCount         = useWishlistStore((s) => s.items.length)
  const freeShippingThreshold = useSettingsStore((s) => s.freeShippingThreshold)
  const searchRef             = useRef<HTMLInputElement>(null)
  const supabase              = createClient()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const checkAdmin = async (userId: string) => {
      const { data: profile } = await supabase.from('profiles').select('role').eq('id', userId).single()
      setIsAdmin(profile?.role === 'admin')
    }
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      if (data.user) checkAdmin(data.user.id)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null)
      if (session?.user) checkAdmin(session.user.id)
      else setIsAdmin(false)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <>
      {/* ── Announcement Bar ── */}
      <div className="bg-gradient-to-r from-brand-red-dark via-brand-red to-brand-crimson text-center py-2.5">
        <p className="text-xs tracking-[0.2em] uppercase font-semibold text-white/95" style={{ fontFamily: 'var(--font-display)' }}>
          🔥 Free shipping on orders over {freeShippingThreshold} EGP &nbsp;·&nbsp; New drops every Friday
        </p>
      </div>

      {/* ── Header ── */}
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-black/80 backdrop-blur-2xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent border-b border-white/5'
        )}
      >
        <nav className="container-store">

          {/* ── MOBILE layout ── */}
          <div className="flex md:hidden items-center h-16 w-full">
            <div className="flex-1 flex items-center justify-start">
              <button
                id="mobile-menu-toggle"
                className="p-2 -ml-1 text-white/70 hover:text-white transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <Link href="/"><StickitLogo size="sm" /></Link>
            </div>
            <div className="flex-1 flex items-center justify-end gap-0.5">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-white/70 hover:text-white transition-colors"
                aria-label="Search"
              >
                <Search size={19} strokeWidth={1.75} />
              </button>
              <Link href="/wishlist" className="relative p-2 text-white/70 hover:text-white transition-colors" aria-label="Wishlist">
                <Heart size={19} strokeWidth={1.75} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-brand-red text-white text-[9px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                className="relative p-2 text-white/70 hover:text-white transition-colors"
                onClick={() => window.dispatchEvent(new CustomEvent('toggleCart'))}
                aria-label="Cart"
              >
                <ShoppingBag size={19} strokeWidth={1.75} />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-1 bg-brand-red text-white text-[9px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* ── DESKTOP layout ── */}
          <div className="hidden md:flex items-center justify-between h-[4.5rem] relative">

            {/* Left nav links */}
            <div className="flex flex-1 items-center justify-start gap-7">
              <Link href="/shop" className="nav-link">Shop</Link>

              {/* Categories dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCatOpen(true)}
                onMouseLeave={() => setCatOpen(false)}
              >
                <button className="nav-link flex items-center gap-1">
                  Categories
                  <ChevronDown
                    size={13}
                    strokeWidth={2}
                    className={cn('transition-transform duration-200', catOpen && 'rotate-180')}
                  />
                </button>
                <div
                  className={cn(
                    'absolute top-full left-0 mt-2 w-52 glass-card border-brand-border shadow-2xl transition-all duration-200 origin-top overflow-hidden',
                    catOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'
                  )}
                >
                  <div className="py-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors group"
                      >
                        <span className="w-1 h-1 rounded-full bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/about" className="nav-link">About</Link>
              <Link href="/contact" className="nav-link">Contact</Link>
            </div>

            {/* Centered logo */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10">
              <Link href="/"><StickitLogo size="md" /></Link>
            </div>

            {/* Right icons */}
            <div className="flex flex-1 items-center justify-end gap-1">
              <button
                id="search-toggle"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 text-white/60 hover:text-white transition-colors"
                aria-label="Search"
              >
                <Search size={19} strokeWidth={1.75} />
              </button>

              <Link href="/wishlist" className="relative p-2.5 text-white/60 hover:text-white transition-colors" aria-label="Wishlist">
                <Heart size={19} strokeWidth={1.75} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-brand-red text-white text-[9px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                id="cart-toggle"
                className="relative p-2.5 text-white/60 hover:text-white transition-colors"
                onClick={() => window.dispatchEvent(new CustomEvent('toggleCart'))}
                aria-label="Cart"
              >
                <ShoppingBag size={19} strokeWidth={1.75} />
                {itemCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-brand-red text-white text-[9px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full animate-pulse-red">
                    {itemCount}
                  </span>
                )}
              </button>

              {/* User dropdown */}
              {user ? (
                <div className="relative group">
                  <button className="p-2.5 text-white/60 hover:text-white transition-colors">
                    <User size={19} strokeWidth={1.75} />
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-52 glass-card border-brand-border shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-2">
                      {isAdmin && (
                        <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-red hover:bg-white/5 transition-colors group/item">
                          <span className="w-1 h-1 rounded-full bg-brand-red shrink-0" />
                          Admin Dashboard
                        </Link>
                      )}
                      <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                        <span className="w-1 h-1 rounded-full bg-white/30 shrink-0" />
                        My Profile
                      </Link>
                      <Link href="/orders" className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                        <span className="w-1 h-1 rounded-full bg-white/30 shrink-0" />
                        My Orders
                      </Link>
                      <Link href="/wishlist" className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                        <span className="w-1 h-1 rounded-full bg-white/30 shrink-0" />
                        Wishlist
                      </Link>
                      <div className="border-t border-white/5 mt-1 pt-1">
                        <button onClick={handleLogout} className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors">
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link href="/login" className="p-2.5 text-white/60 hover:text-white transition-colors" aria-label="Login">
                  <User size={19} strokeWidth={1.75} />
                </Link>
              )}
            </div>
          </div>

        </nav>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-white/5 bg-black/60 backdrop-blur-xl animate-fade-in">
            <form onSubmit={handleSearchSubmit} className="container-store py-4">
              <div className="flex items-center gap-4">
                <Search size={16} className="text-white/30 shrink-0" strokeWidth={1.75} />
                <input
                  ref={searchRef}
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stickers, packs, categories..."
                  className="flex-1 bg-transparent text-white placeholder-white/25 focus:outline-none text-sm"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="text-white/30 hover:text-white transition-colors">
                  <X size={16} strokeWidth={1.75} />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 top-[98px] bg-black/95 backdrop-blur-2xl z-40 animate-fade-in overflow-y-auto">
            <div className="container-store py-8 flex flex-col gap-1">
              <Link href="/shop" onClick={() => setMobileOpen(false)} className="block py-4 text-xl font-display font-bold text-white hover:text-brand-red transition-colors border-b border-white/5">
                Shop All
              </Link>
              <p className="text-xs text-brand-red uppercase tracking-widest font-semibold mt-6 mb-3">Categories</p>
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 pl-4 text-base font-display font-semibold text-white/60 hover:text-white transition-colors border-l border-white/10 hover:border-brand-red"
                >
                  {cat.label}
                </Link>
              ))}
              <div className="pt-6 border-t border-white/5 mt-4 flex flex-col gap-1">
                <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-display font-semibold text-white/60 hover:text-white transition-colors">About</Link>
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-display font-semibold text-white/60 hover:text-white transition-colors">Contact</Link>
              </div>
              <div className="pt-6 border-t border-white/5 mt-2">
                {user ? (
                  <div className="flex flex-col gap-1">
                    {isAdmin && <Link href="/admin" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-display font-bold text-brand-red">Admin Dashboard</Link>}
                    <Link href="/profile" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-display font-semibold text-white/60 hover:text-white transition-colors">My Profile</Link>
                    <Link href="/orders" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-display font-semibold text-white/60 hover:text-white transition-colors">My Orders</Link>
                    <button onClick={handleLogout} className="block py-3 text-left text-base font-display font-semibold text-white/30 hover:text-white/60 transition-colors">Sign Out</button>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-outline flex-1 text-center text-sm py-3">Sign In</Link>
                    <Link href="/register" onClick={() => setMobileOpen(false)} className="btn-red flex-1 text-center text-sm py-3">Join Now</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
