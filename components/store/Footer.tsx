'use client'

import Link from 'next/link'
import { Mail, MapPin, Phone, Globe, MessageCircle, Play } from 'lucide-react'

const links1 = [
  { label: 'Shop All',        href: '/shop'            },
  { label: 'New Arrivals',    href: '/shop?sort=newest'},
  { label: 'Best Sellers',    href: '/shop?sort=best-seller'},
  { label: 'Laptop Stickers', href: '/laptop-stickers' },
  { label: 'Gaming',          href: '/gaming'          },
  { label: 'Anime',           href: '/anime'           },
  { label: 'Packs',           href: '/packs'           },
  { label: 'Limited Edition', href: '/limited-edition' },
]

const links2 = [
  { label: 'About Us',     href: '/about'    },
  { label: 'Contact',      href: '/contact'  },
  { label: 'FAQ',          href: '/faq'      },
  { label: 'Policies',     href: '/policies' },
  { label: 'Track Order',  href: '/orders'   },
]

const socials = [
  { icon: Globe,          href: 'https://instagram.com/stickit.store', label: 'Instagram' },
  { icon: MessageCircle,  href: 'https://twitter.com/stickitstore',    label: 'X'         },
  { icon: Play,           href: 'https://youtube.com/@stickit',        label: 'YouTube'   },
]

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-8 border-black">

      {/* Marquee */}
      <div className="overflow-hidden py-4 border-b-4 border-white bg-red">
        <div className="marquee-wrapper border-none bg-transparent py-0">
          <div className="marquee-track">
            {Array(10).fill(null).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-8 px-8 font-display text-2xl text-white whitespace-nowrap">
                <span>STICKIT</span>
                <span className="text-[#FFEA00]">✦</span>
                <span>EXPRESS YOURSELF</span>
                <span className="text-[#FFEA00]">✦</span>
                <span>PREMIUM VINYL</span>
                <span className="text-[#FFEA00]">✦</span>
                <span>FAST SHIPPING</span>
                <span className="text-[#FFEA00]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-store py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6 group">
            <div className="w-12 h-12 bg-[#FFEA00] border-4 border-white rounded-none flex items-center justify-center shadow-[4px_4px_0px_#fff]">
              <span className="font-display text-3xl text-black pt-1">S</span>
            </div>
            <span className="font-display text-4xl text-white tracking-widest pt-1 drop-shadow-[2px_2px_0px_#FF0000]">STICKIT</span>
          </Link>
          <p className="body-md text-white font-bold leading-relaxed mb-6">
            Premium waterproof vinyl stickers. Bold designs for laptops, gaming setups, cars, and everything you own.
          </p>
          <div className="flex flex-col gap-4">
            {[
              { icon: Mail,    text: 'hello@stickit.store'  },
              { icon: Phone,   text: '+20 100 000 0000'     },
              { icon: MapPin,  text: 'Cairo, Egypt'         },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <Icon size={20} strokeWidth={2.5} className="text-[#FFEA00] shrink-0" />
                <span className="body-md font-bold text-white">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Shop links */}
        <div>
          <h4 className="font-display text-2xl text-red mb-6 drop-shadow-[1px_1px_0px_#fff]">SHOP</h4>
          <ul className="space-y-3">
            {links1.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="body-md font-bold text-white hover:text-[#FFEA00] hover:pl-2 transition-all inline-block uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help links */}
        <div>
          <h4 className="font-display text-2xl text-red mb-6 drop-shadow-[1px_1px_0px_#fff]">HELP</h4>
          <ul className="space-y-3">
            {links2.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="body-md font-bold text-white hover:text-[#FFEA00] hover:pl-2 transition-all inline-block uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter + Socials */}
        <div>
          <h4 className="font-display text-2xl text-red mb-6 drop-shadow-[1px_1px_0px_#fff]">STAY IN THE LOOP</h4>
          <p className="body-md font-bold text-white mb-6">Get early access to drops, exclusive deals, and new designs.</p>
          <form className="flex gap-0 mb-8 border-4 border-white shadow-[6px_6px_0px_#FF0000]" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 bg-white text-black font-bold outline-none placeholder:text-black/50"
            />
            <button type="submit" className="px-6 py-3 bg-red text-white font-display text-xl hover:bg-[#FFEA00] hover:text-black border-l-4 border-white transition-colors">
              JOIN
            </button>
          </form>
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-12 h-12 bg-white border-4 border-white flex items-center justify-center text-black hover:bg-[#FFEA00] hover:-translate-y-1 shadow-[4px_4px_0px_#FF0000] transition-all"
              >
                <Icon size={24} strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-4 border-white py-6 bg-black">
        <div className="container-store flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="body-md font-bold text-white uppercase">
            © {new Date().getFullYear()} Stickit. All rights reserved.
          </p>
          <div className="flex items-center gap-2 font-bold uppercase">
            <span className="text-white">Made with</span>
            <span className="text-red animate-pulse text-xl">♥</span>
            <span className="text-white">in Egypt</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
