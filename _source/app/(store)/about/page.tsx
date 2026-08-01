import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About Stickit', description: 'Learn about Stickit — premium stickers for every vibe.' }

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      <div className="relative py-20 md:py-28 border-b border-white/5 overflow-hidden" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
        <div className="container-store text-center">
          <p className="section-label mb-4">Our Story</p>
          <h1 className="heading-lg text-white mb-5">Built by Sticker Lovers</h1>
          <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">
            Stickit was born from a simple idea: everyone deserves to express themselves boldly. We started in 2023 with 100 designs and a table. Today we ship 10,000+ designs across Egypt and beyond.
          </p>
        </div>
      </div>
      <div className="container-store py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { stat: '10K+', label: 'Unique Designs' },
            { stat: '50K+', label: 'Happy Customers' },
            { stat: '24h',  label: 'Dispatch Time'  },
          ].map((s, i) => (
            <div key={i} className="glass-card p-8 text-center hover:border-brand-red/20 transition-colors">
              <p className="font-display font-black text-5xl text-brand-red mb-2">{s.stat}</p>
              <p className="text-white/50 font-display font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-md text-white mb-6">Our Mission</h2>
          <p className="text-white/45 leading-relaxed mb-5">We believe stickers are more than decoration — they're a form of self-expression. Whether you're a gamer, anime fan, streetwear lover, or just someone who wants their laptop to say something about who they are, Stickit has your back.</p>
          <p className="text-white/45 leading-relaxed">All our stickers are made from premium vinyl with UV-resistant inks — they're waterproof, scratch-proof, and built to last years, not months.</p>
        </div>
      </div>
    </div>
  )
}
