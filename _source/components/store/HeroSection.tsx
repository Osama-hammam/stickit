'use client'

import Link from 'next/link'
import { ArrowRight, Zap, Package, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

const floatingStickers = [
  { emoji: '🔥', size: 'text-4xl', x: '78%', y: '18%', delay: '0s',    duration: '6s'  },
  { emoji: '⚡', size: 'text-5xl', x: '88%', y: '55%', delay: '1.5s',  duration: '8s'  },
  { emoji: '💀', size: 'text-3xl', x: '12%', y: '25%', delay: '0.8s',  duration: '7s'  },
  { emoji: '🎮', size: 'text-4xl', x: '6%',  y: '65%', delay: '2s',    duration: '9s'  },
  { emoji: '🌟', size: 'text-2xl', x: '82%', y: '80%', delay: '0.3s',  duration: '6.5s'},
  { emoji: '🐉', size: 'text-5xl', x: '60%', y: '10%', delay: '1s',    duration: '7.5s'},
  { emoji: '🎴', size: 'text-3xl', x: '20%', y: '80%', delay: '2.5s',  duration: '8.5s'},
  { emoji: '✨', size: 'text-2xl', x: '45%', y: '88%', delay: '0.5s',  duration: '5.5s'},
]

const pills = [
  { icon: Star,    label: '10,000+ Designs' },
  { icon: Zap,     label: 'Waterproof & Durable' },
  { icon: Package, label: 'Fast Shipping' },
]

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── Dark gradient background ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(185,28,28,0.35) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(220,20,60,0.2) 0%, transparent 60%), #0A0A0A',
        }}
      />

      {/* ── Grid pattern overlay ── */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Floating sticker emojis ── */}
      {floatingStickers.map((sticker, i) => (
        <div
          key={i}
          className={`absolute z-10 pointer-events-none select-none ${sticker.size} opacity-20 hover:opacity-40 transition-opacity`}
          style={{
            left: sticker.x,
            top: sticker.y,
            animation: `float ${sticker.duration} ease-in-out infinite`,
            animationDelay: sticker.delay,
            filter: 'drop-shadow(0 0 8px rgba(255,45,45,0.3))',
          }}
        >
          {sticker.emoji}
        </div>
      ))}

      {/* ── Large red glow orb ── */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,45,45,0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ── Main content ── */}
      <div className="container-store relative z-20 py-24 md:py-32">
        <div
          className="max-w-4xl"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(32px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {/* Label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'linear-gradient(90deg, #FF2D2D, transparent)' }} />
            <span className="section-label">New Collection 2025</span>
          </div>

          {/* Headline */}
          <h1
            className="heading-xl mb-4 leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-white block">Express</span>
            <span className="block" style={{
              background: 'linear-gradient(135deg, #FF2D2D 0%, #FF6B35 40%, #FF2D2D 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
              animation: 'gradientShift 3s linear infinite',
              textShadow: 'none',
            }}>
              Yourself.
            </span>
            <span className="text-white block">Stick It.</span>
          </h1>

          {/* Subtext */}
          <p
            className="text-base md:text-xl text-white/55 mb-10 max-w-xl leading-relaxed"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.8s 0.2s cubic-bezier(0.16,1,0.3,1), transform 0.8s 0.2s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            10,000+ bold sticker designs for your laptop, gaming setup, phone, and everything in between. Waterproof. Premium. Made to last.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.8s 0.3s cubic-bezier(0.16,1,0.3,1), transform 0.8s 0.3s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <Link
              href="/shop"
              id="hero-cta-shop"
              className="btn-red text-base px-8 py-4 z-10"
            >
              Shop Now
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/packs"
              id="hero-cta-packs"
              className="btn-outline text-base px-8 py-4 z-10"
            >
              Browse Collections
            </Link>
          </div>

          {/* Feature Pills */}
          <div
            className="flex flex-wrap gap-3"
            style={{
              opacity: mounted ? 1 : 0,
              transition: 'opacity 0.8s 0.5s ease',
            }}
          >
            {pills.map((pill, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 glass-card text-sm text-white/70 font-medium"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <pill.icon size={14} className="text-brand-red" />
                {pill.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 opacity-40">
        <div
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
        >
          <div
            className="w-1 h-2 bg-brand-red rounded-full"
            style={{ animation: 'float 1.5s ease-in-out infinite' }}
          />
        </div>
      </div>
    </section>
  )
}
