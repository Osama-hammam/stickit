import Link from 'next/link'
import StickitLogo from '@/components/StickitLogo'
import { Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react'

const shopLinks = [
  { label: 'Shop All',        href: '/shop'           },
  { label: 'Laptop Stickers', href: '/laptop-stickers'},
  { label: 'Gaming',          href: '/gaming'         },
  { label: 'Anime',           href: '/anime'          },
  { label: 'Packs',           href: '/packs'          },
  { label: 'Limited Edition', href: '/limited-edition'},
]

const helpLinks = [
  { label: 'About Us',       href: '/about'    },
  { label: 'Contact',        href: '/contact'  },
  { label: 'FAQ',            href: '/faq'      },
  { label: 'Policies',       href: '/policies' },
  { label: 'Track Order',    href: '/orders'   },
]

const socials = [
  { icon: Instagram, href: 'https://instagram.com/stickit.store', label: 'Instagram' },
  { icon: Twitter,   href: 'https://twitter.com/stickitstore',    label: 'Twitter'   },
  { icon: Youtube,   href: 'https://youtube.com/@stickit',        label: 'YouTube'   },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">
      {/* Marquee band */}
      <div className="border-y border-white/5 overflow-hidden py-3 bg-brand-red/5">
        <div className="marquee-track">
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-6 text-xs font-display font-bold text-brand-red/60 uppercase tracking-widest whitespace-nowrap">
              <span>Stickit</span>
              <span className="text-brand-red">✦</span>
              <span>Express Yourself</span>
              <span className="text-brand-red">✦</span>
              <span>Premium Stickers</span>
              <span className="text-brand-red">✦</span>
              <span>Fast Shipping</span>
              <span className="text-brand-red">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="container-store py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand col */}
          <div className="md:col-span-1">
            <Link href="/"><StickitLogo size="md" /></Link>
            <p className="text-sm text-white/35 mt-4 leading-relaxed max-w-xs">
              Premium stickers for every vibe. Express yourself boldly — on your laptop, phone, car, and beyond.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-brand-red hover:border-brand-red/30 transition-colors"
                >
                  <s.icon size={15} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/35 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">Help</h4>
            <ul className="space-y-3">
              {helpLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/35 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm text-white/35">
                <Mail size={14} className="text-brand-red shrink-0" />
                hello@stickit.store
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/35">
                <Phone size={14} className="text-brand-red shrink-0" />
                +20 10 1234 5678
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/35">
                <MapPin size={14} className="text-brand-red shrink-0 mt-0.5" />
                Cairo, Egypt
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-store py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/20">© {new Date().getFullYear()} Stickit. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/policies" className="text-xs text-white/20 hover:text-white/50 transition-colors">Privacy</Link>
            <Link href="/policies" className="text-xs text-white/20 hover:text-white/50 transition-colors">Terms</Link>
            <Link href="/policies" className="text-xs text-white/20 hover:text-white/50 transition-colors">Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
