'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Zap } from 'lucide-react'

const words = ['LAPTOPS', 'GAMING', 'ANIME', 'CARS', 'PHONES', 'EVERYTHING']

export default function HeroSection() {
  const [mounted, setMounted]   = useState(false)
  const [wordIdx, setWordIdx]   = useState(0)

  useEffect(() => {
    setTimeout(() => setMounted(true), 80)
    const interval = setInterval(() => {
      setWordIdx((i) => (i + 1) % words.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-bg border-b-4 border-black">

      {/* ── Background Grid ── */}
      <div 
        className="absolute inset-0 pointer-events-none z-0" 
        style={{
          backgroundImage: 'radial-gradient(#000 3px, transparent 3px)',
          backgroundSize: '48px 48px',
          opacity: 0.15
        }}
      />

      <div className="container-store relative z-20 pt-20 pb-24 md:pt-28 md:pb-32 flex flex-col items-center text-center">

        {/* Label */}
        <div className="mb-8" style={{ opacity: mounted ? 1 : 0, transition: 'all 0.5s' }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 border-[3px] border-black bg-white shadow-[6px_6px_0px_#000] rotate-2">
            <Zap size={16} className="text-black fill-yellow-400" />
            <span className="font-display text-xl text-black tracking-wider pt-1">DROP 001 // YOUTH CULTURE</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ opacity: mounted ? 1 : 0, transition: 'all 0.5s 0.1s' }}>
          <h1 className="display-hero text-black mb-0 leading-[0.85]" style={{ textShadow: '6px 6px 0px #fff' }}>
            <span className="block">WE STICK</span>
            <span className="block">
              <span key={wordIdx} className="inline-block text-white" style={{ textShadow: '8px 8px 0px #000' }}>
                {words[wordIdx]}
              </span>
            </span>
          </h1>
        </div>

        {/* Subtext + CTA */}
        <div className="mt-12 flex flex-col items-center gap-8" style={{ opacity: mounted ? 1 : 0, transition: 'opacity 0.5s 0.2s' }}>
          <p className="text-black body-lg max-w-xl bg-white border-[3px] border-black p-4 md:p-5 shadow-[6px_6px_0px_#000] -rotate-1 text-sm md:text-lg">
            Premium waterproof vinyl stickers. Bold designs for your setup, car, phone, and everything in between.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-5 w-full sm:w-auto px-4 sm:px-0">
            <Link href="/shop" className="btn-primary text-xl md:text-2xl px-8 md:px-12 py-4 md:py-5 w-full sm:w-auto justify-center">
              SHOP NOW
              <ArrowRight size={24} strokeWidth={3} />
            </Link>
            <Link href="/packs" className="btn-outline text-xl md:text-2xl px-8 md:px-12 py-4 md:py-5 bg-[#FFEA00] w-full sm:w-auto justify-center">
              VIEW PACKS
            </Link>
          </div>
        </div>

      </div>

      {/* ── Marquee Footer ── */}
      <div className="absolute bottom-0 w-full border-t-[4px] border-black bg-white text-black py-2 md:py-4 z-20 overflow-hidden flex whitespace-nowrap shadow-[0_-4px_0px_rgba(0,0,0,0.1)]">
        <div className="marquee-track font-display text-2xl md:text-4xl tracking-wide flex items-center gap-6 md:gap-8">
          {[...Array(12)].map((_, i) => (
            <span key={i}>🔥 100% WATERPROOF • PREMIUM VINYL • FAST SHIPPING • NO BULLSHIT • </span>
          ))}
        </div>
      </div>
      
    </section>
  )
}
