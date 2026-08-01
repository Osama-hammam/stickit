'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    toast.success('Message sent! We\'ll get back to you within 24h 📩')
  }

  return (
    <div className="min-h-screen bg-brand-black">
      <div className="relative py-20 border-b border-white/5" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
        <div className="container-store text-center">
          <p className="section-label mb-4">Get in Touch</p>
          <h1 className="heading-lg text-white">Contact Us</h1>
        </div>
      </div>
      <div className="container-store py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="heading-md text-white mb-6">We&apos;d love to hear from you</h2>
          <p className="text-white/40 leading-relaxed mb-8">Whether you have a question, a bulk order inquiry, or just want to say hi — drop us a message and we&apos;ll get back to you fast.</p>
          <div className="space-y-5">
            {[
              { icon: Mail,    label: 'Email',    value: 'hello@stickit.store'  },
              { icon: Phone,   label: 'Phone',    value: '+20 10 1234 5678'     },
              { icon: MapPin,  label: 'Location', value: 'Cairo, Egypt'         },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center shrink-0">
                  <c.icon size={16} className="text-brand-red" />
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider">{c.label}</p>
                  <p className="text-white text-sm font-medium">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card p-8">
          {sent ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">📩</div>
              <p className="font-display font-bold text-white text-xl mb-2">Message sent!</p>
              <p className="text-white/40 text-sm">We&apos;ll respond within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Name</label><input required placeholder="Your name" className="input-base" /></div>
              <div><label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Email</label><input required type="email" placeholder="you@email.com" className="input-base" /></div>
              <div><label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Subject</label><input required placeholder="Order inquiry, feedback..." className="input-base" /></div>
              <div><label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Message</label><textarea required rows={5} placeholder="Tell us more..." className="input-base resize-none" /></div>
              <button type="submit" className="btn-red w-full py-4 flex items-center justify-center gap-2"><MessageCircle size={16}/>Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
