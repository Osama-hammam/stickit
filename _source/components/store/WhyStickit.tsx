import { Shield, Zap, RefreshCw, Truck } from 'lucide-react'

const perks = [
  {
    icon: Shield,
    title: 'Premium Vinyl',
    desc: 'Weatherproof, scratch-resistant stickers that last years, not months.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Zap,
    title: 'Bold Designs',
    desc: '10,000+ original designs crafted by independent artists worldwide.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: Truck,
    title: 'Fast Shipping',
    desc: 'Dispatched within 24 hours. Free shipping on orders over 500 EGP.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    desc: '14-day returns, no questions asked. Your satisfaction is guaranteed.',
    color: 'text-brand-red',
    bg: 'bg-brand-red/10',
  },
]

export default function WhyStickit() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-store">
        <div className="text-center mb-14">
          <p className="section-label mb-3">Why We're Different</p>
          <h2 className="heading-md text-white">The Stickit Promise</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk, i) => (
            <div
              key={i}
              className="group glass-card p-6 hover:border-brand-red/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl ${perk.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <perk.icon size={22} className={perk.color} strokeWidth={1.75} />
              </div>
              <h3 className="font-display font-bold text-white text-base mb-2">{perk.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
