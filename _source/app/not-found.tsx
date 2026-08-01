import Link from 'next/link'
import StickitLogo from '@/components/StickitLogo'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-center px-4"
      style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
      <StickitLogo size="lg" />
      <h1 className="font-display font-black text-white mt-8 mb-3" style={{ fontSize: 'clamp(4rem,15vw,10rem)', lineHeight:1 }}>404</h1>
      <p className="text-white/40 text-lg mb-8">This page peeled off. Can't find it.</p>
      <Link href="/" className="btn-red px-8 py-4 text-base">Back to Home</Link>
    </div>
  )
}
