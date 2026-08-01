import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Policies — Stickit' }

export default function PoliciesPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      <div className="relative py-20 border-b border-white/5" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
        <div className="container-store text-center">
          <p className="section-label mb-4">Legal</p>
          <h1 className="heading-lg text-white">Our Policies</h1>
        </div>
      </div>
      <div className="container-store py-16 max-w-3xl mx-auto space-y-12">
        {[
          { title: 'Shipping Policy', body: 'We dispatch all orders within 24 hours on business days. Shipping within Cairo takes 1–2 business days. Outside Cairo, allow 2–4 business days. Free shipping is available on orders over 500 EGP.' },
          { title: 'Return Policy', body: 'We accept returns within 14 days of delivery for defective or damaged items. To initiate a return, contact us at hello@stickit.store with your order number and photos of the issue. We\'ll send a replacement at no cost.' },
          { title: 'Privacy Policy', body: 'We collect your name, email, phone, and address solely to process and deliver your orders. We never sell your data to third parties. Your payment information is processed securely and never stored on our servers.' },
          { title: 'Terms of Service', body: 'By using Stickit, you agree to our terms. All designs on Stickit are either original or licensed. Unauthorized reproduction of our designs is prohibited. We reserve the right to cancel orders that violate our terms.' },
        ].map((section, i) => (
          <div key={i} className="glass-card p-8">
            <h2 className="font-display font-bold text-white text-xl mb-4">{section.title}</h2>
            <p className="text-white/45 text-sm leading-relaxed">{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
