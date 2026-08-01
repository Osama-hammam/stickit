import Link from 'next/link'

const categories = [
  {
    name: 'Laptop',
    href: '/laptop-stickers',
    emoji: '💻',
    color: 'from-blue-600/20 to-blue-900/5',
    border: 'border-blue-500/20',
    desc: 'Personalize your setup',
    count: '1,200+',
  },
  {
    name: 'Gaming',
    href: '/gaming',
    emoji: '🎮',
    color: 'from-green-600/20 to-green-900/5',
    border: 'border-green-500/20',
    desc: 'Controller, console & more',
    count: '800+',
  },
  {
    name: 'Anime',
    href: '/anime',
    emoji: '⛩️',
    color: 'from-purple-600/20 to-purple-900/5',
    border: 'border-purple-500/20',
    desc: 'Fan favorites & originals',
    count: '2,500+',
  },
  {
    name: 'Cars',
    href: '/cars',
    emoji: '🚗',
    color: 'from-yellow-600/20 to-yellow-900/5',
    border: 'border-yellow-500/20',
    desc: 'JDM, tuner & classic',
    count: '600+',
  },
  {
    name: 'Cute',
    href: '/cute',
    emoji: '🌸',
    color: 'from-pink-600/20 to-pink-900/5',
    border: 'border-pink-500/20',
    desc: 'Kawaii & pastel vibes',
    count: '950+',
  },
  {
    name: 'Packs',
    href: '/packs',
    emoji: '📦',
    color: 'from-brand-red/15 to-brand-red-dark/5',
    border: 'border-brand-red/20',
    desc: 'Best value bundles',
    count: '150+',
  },
  {
    name: 'Limited Edition',
    href: '/limited-edition',
    emoji: '⭐',
    color: 'from-orange-600/20 to-orange-900/5',
    border: 'border-orange-500/20',
    desc: 'Rare & exclusive drops',
    count: '50+',
  },
]

export default function CategoriesSection() {
  return (
    <section className="py-20 md:py-28 bg-[#0F0F0F]">
      <div className="container-store">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Browse by Vibe</p>
          <h2 className="heading-md text-white">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`group relative p-5 rounded-2xl bg-gradient-to-br ${cat.color} border ${cat.border} hover:scale-105 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] overflow-hidden`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {cat.emoji}
              </div>
              <h3 className="font-display font-bold text-white text-base mb-1">{cat.name}</h3>
              <p className="text-xs text-white/40">{cat.desc}</p>
              <p className="text-xs text-brand-red font-bold mt-2">{cat.count} designs</p>

              {/* Hover arrow */}
              <div className="absolute bottom-4 right-4 text-white/0 group-hover:text-white/50 transition-colors font-bold text-lg">
                →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
