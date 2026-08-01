import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FAQ — Frequently Asked Questions', description: 'Find answers to common questions about Stickit orders, shipping, and products.' }

const faqs = [
  { q: 'Are the stickers waterproof?', a: 'Yes! All Stickit stickers are made from premium vinyl with waterproof lamination. They can handle rain, spills, and everyday wear.' },
  { q: 'How long do they last?', a: 'Our stickers are UV-resistant and designed to last 3–5 years outdoors and even longer indoors on surfaces like laptops and water bottles.' },
  { q: 'Can I remove them without damage?', a: 'Yes, our stickers are removable on most surfaces without leaving residue when removed carefully. We don\'t recommend them on painted walls.' },
  { q: 'How long does shipping take?', a: 'Orders within Cairo typically arrive in 1–2 business days. Outside Cairo, expect 2–4 business days. We dispatch within 24 hours of your order.' },
  { q: 'Do you ship internationally?', a: 'Currently we ship across Egypt. International shipping is coming soon — sign up to our newsletter to be notified!' },
  { q: 'Can I return stickers?', a: 'If your stickers arrive damaged or defective, we\'ll replace them for free. Contact us within 14 days of receiving your order.' },
  { q: 'Are there bulk order discounts?', a: 'Absolutely! Contact us for bulk orders over 100 units and we\'ll provide a custom quote.' },
  { q: 'Can I customize my own sticker?', a: 'Custom stickers are coming soon! Sign up to our newsletter to be the first to know.' },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      <div className="relative py-20 border-b border-white/5" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
        <div className="container-store text-center">
          <p className="section-label mb-4">Help Center</p>
          <h1 className="heading-lg text-white">Frequently Asked Questions</h1>
        </div>
      </div>
      <div className="container-store py-16 max-w-3xl mx-auto">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card p-6 hover:border-brand-red/20 transition-colors">
              <h3 className="font-display font-bold text-white mb-2 text-base">{faq.q}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 glass-card p-8 text-center">
          <p className="font-display font-bold text-white text-lg mb-2">Still have questions?</p>
          <p className="text-white/40 text-sm mb-5">Our team is here to help — reach out anytime.</p>
          <a href="/contact" className="btn-red px-8 py-3 inline-flex">Contact Us</a>
        </div>
      </div>
    </div>
  )
}
