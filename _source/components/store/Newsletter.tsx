'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowRight } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    toast.success('You\'re in! 🔥 Welcome to the Stickit fam.')
    setEmail('')
  }

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Red gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(185,28,28,0.2) 0%, transparent 70%), #0A0A0A',
        }}
      />

      <div className="container-store relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-6">📬</div>
          <p className="section-label mb-4">Stay in the Loop</p>
          <h2 className="heading-md text-white mb-4">Get Early Access to New Drops</h2>
          <p className="text-white/50 mb-8 leading-relaxed">
            Join 50,000+ sticker lovers. Be the first to know about new designs, exclusive discounts, and limited edition drops.
          </p>

          {submitted ? (
            <div className="glass-card px-8 py-6 text-center">
              <div className="text-4xl mb-3">🎉</div>
              <p className="font-display font-bold text-white text-lg">You&apos;re on the list!</p>
              <p className="text-white/40 text-sm mt-1">Expect fire in your inbox soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="input-base flex-1"
              />
              <button type="submit" className="btn-red whitespace-nowrap">
                Subscribe
                <ArrowRight size={16} />
              </button>
            </form>
          )}

          <p className="text-xs text-white/20 mt-4">No spam. Unsubscribe anytime. 🤝</p>
        </div>
      </div>
    </section>
  )
}
