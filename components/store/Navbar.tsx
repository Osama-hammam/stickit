'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, Heart, Menu, X, ChevronDown, User } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useWishlistStore } from '@/lib/store/wishlistStore'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Shop',           href: '/shop'           },
  { label: 'New Arrivals',   href: '/shop?sort=newest' },
  { label: 'Best Sellers',   href: '/shop?sort=best-seller' },
  { label: 'Packs',          href: '/packs'          },
  { label: 'Limited',        href: '/limited-edition'},
]

const CATEGORIES = [
  { label: '💻 Laptop',  href: '/laptop-stickers' },
  { label: '🎮 Gaming',  href: '/gaming'          },
  { label: '⛩️ Anime',   href: '/anime'           },
  { label: '🚗 Cars',    href: '/cars'            },
  { label: '🌸 Cute',    href: '/cute'            },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery]           = useState('')
  const [catOpen, setCatOpen]       = useState(false)
  const [user, setUser]             = useState<any>(null)
  const [isAdmin, setIsAdmin]       = useState(false)

  const cartCount    = useCartStore((s) => s.getItemCount())
  const wishCount    = useWishlistStore((s) => s.items.length)
  const searchRef    = useRef<HTMLInputElement>(null)
  const router       = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    let unsub: (() => void) | null = null
    try {
      const sb = createClient()
      sb.auth.getUser().then(({ data }) => {
        setUser(data?.user ?? null)
        if (data?.user) sb.from('profiles').select('role').eq('id', data.user.id).single()
          .then(({ data: p }) => setIsAdmin(p?.role === 'admin'))
      }).catch(() => {})
      const { data: l } = sb.auth.onAuthStateChange((_, s) => {
        setUser(s?.user ?? null)
        if (!s?.user) setIsAdmin(false)
      })
      unsub = () => l.subscription.unsubscribe()
    } catch {}
    return () => { try { unsub?.() } catch {} }
  }, [])

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 100)
  }, [searchOpen])

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail
      if (detail?.open) setMobileOpen(false)
    }
    window.addEventListener('toggleCart', handler)
    return () => window.removeEventListener('toggleCart', handler)
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
    }
  }

  async function handleSignOut() {
    try {
      const sb = createClient()
      await sb.auth.signOut()
      setUser(null)
      router.push('/')
    } catch {}
  }

  return (
    <>
      {/* ── Top bar ── */}
      <div className="w-full bg-black text-white text-center py-2 label-xs hidden md:block z-50 relative border-b-4 border-black">
        🔥 FREE SHIPPING ON ORDERS OVER 500 EGP &nbsp;|&nbsp; USE CODE <strong className="text-[#FFEA00]">WELCOME10</strong> FOR 10% OFF
      </div>

      {/* ── Main navbar ── */}
      <header
        className="sticky top-0 z-50 w-full transition-all duration-200 border-b-[4px] border-black"
        style={{
          background: '#FFFFFF',
          boxShadow: scrolled ? '0 8px 0px rgba(0,0,0,1)' : 'none',
        }}
      >
        <div className="container-store flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-10 h-10 border-4 border-black bg-red flex items-center justify-center shadow-[2px_2px_0px_#000] group-hover:shadow-[4px_4px_0px_#000] group-hover:-translate-y-0.5 transition-all">
              <span className="font-display text-2xl text-white pt-1">S</span>
            </div>
            <span className="font-display text-3xl md:text-4xl text-black tracking-wide pt-1 drop-shadow-[2px_2px_0px_#FF0000]">
              STICKIT
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
               <Link key={link.href} href={link.href} className="nav-link">
                 {link.label}
               </Link>
            ))}
            {/* Categories dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <button className="nav-link flex items-center gap-1">
                Categories <ChevronDown size={16} strokeWidth={3} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
              </button>
              {catOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50">
                  <div className="bg-white border-[4px] border-black shadow-[6px_6px_0px_#000] py-2 min-w-48 flex flex-col">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="px-5 py-3 font-body font-bold text-black border-b-2 border-transparent hover:border-black hover:bg-[#FFEA00] transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="btn-icon"
              aria-label="Search"
            >
              <Search size={20} strokeWidth={3} />
            </button>

            {/* Wishlist */}
            <Link href="/wishlist" className="btn-icon relative" aria-label="Wishlist">
              <Heart size={20} strokeWidth={3} />
              {wishCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-6 h-6 border-2 border-black bg-red text-white flex items-center justify-center font-display text-sm">
                  {wishCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('toggleCart', { detail: { open: true } }))}
              className="btn-icon relative"
              aria-label="Cart"
              id="open-cart-btn"
            >
              <ShoppingCart size={20} strokeWidth={3} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-6 h-6 border-2 border-black bg-red text-white flex items-center justify-center font-display text-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User */}
            {user ? (
              <div className="hidden md:flex items-center gap-3 ml-2 border-l-4 border-black pl-4">
                {isAdmin && (
                  <Link href="/admin" className="label-xs text-red hover:text-black">ADMIN</Link>
                )}
                <Link href="/profile" className="btn-icon" aria-label="Profile">
                  <User size={20} strokeWidth={3} />
                </Link>
                <button onClick={handleSignOut} className="label-xs text-black hover:text-red border-b-2 border-black pb-0.5">
                  OUT
                </button>
              </div>
            ) : (
              <Link href="/login" className="hidden md:flex btn-primary py-2 px-6 ml-2 text-xl bg-black text-white hover:bg-[#FFEA00] hover:text-black hover:shadow-[4px_4px_0px_#000]">
                SIGN IN
              </Link>
            )}

            {/* Mobile menu btn */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden btn-icon ml-2"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t-[4px] border-black bg-[#FFEA00]">
            <form onSubmit={handleSearch} className="container-store py-4 flex items-center gap-4">
              <Search size={24} strokeWidth={3} className="text-black shrink-0" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stickers…"
                className="flex-1 bg-transparent text-black font-body font-bold text-lg outline-none placeholder:text-black/50"
              />
              {query && (
                <button type="submit" className="btn-primary py-2 px-8 text-xl">
                  GO
                </button>
              )}
              <button type="button" onClick={() => setSearchOpen(false)} className="text-black hover:text-red transition-colors ml-2 bg-white border-2 border-black p-1 shadow-[2px_2px_0px_#000]">
                <X size={20} strokeWidth={3} />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex" style={{ top: '84px' }}>
          <div className="w-full h-full overflow-y-auto bg-red py-6 px-6 flex flex-col gap-4 border-t-4 border-black">
            {[...NAV_LINKS, ...CATEGORIES].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-4 font-display text-4xl text-black border-4 border-black bg-white shadow-[6px_6px_0px_#000] hover:bg-[#FFEA00] hover:-translate-y-1 transition-all"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-8 pt-6 border-t-4 border-black">
              {user ? (
                <div className="flex flex-col gap-4">
                  {isAdmin && (
                    <Link href="/admin" onClick={() => setMobileOpen(false)} className="btn-primary text-2xl w-full bg-white text-black">ADMIN DASHBOARD</Link>
                  )}
                  <Link href="/profile" onClick={() => setMobileOpen(false)} className="btn-primary text-2xl w-full bg-white text-black">MY PROFILE</Link>
                  <Link href="/orders" onClick={() => setMobileOpen(false)} className="btn-primary text-2xl w-full bg-white text-black">MY ORDERS</Link>
                  <button onClick={handleSignOut} className="btn-primary text-2xl w-full bg-black text-white">SIGN OUT</button>
                </div>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-primary text-3xl w-full py-6 bg-black text-white">SIGN IN</Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
