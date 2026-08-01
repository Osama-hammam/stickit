import React from 'react'

interface StickitLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: { text: 'text-lg', dot: 'w-1.5 h-1.5' },
  md: { text: 'text-2xl', dot: 'w-2 h-2' },
  lg: { text: 'text-4xl', dot: 'w-2.5 h-2.5' },
}

export default function StickitLogo({ size = 'md', className = '' }: StickitLogoProps) {
  const s = sizes[size]
  return (
    <span
      className={`inline-flex items-center gap-0.5 font-display font-black tracking-tighter select-none ${s.text} ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className="text-white">STICK</span>
      <span
        className="relative"
        style={{
          background: 'linear-gradient(135deg, #FF2D2D 0%, #FF6B35 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        IT
      </span>
      <span
        className={`${s.dot} rounded-full ml-0.5 self-start mt-1 shrink-0`}
        style={{ background: 'linear-gradient(135deg, #FF2D2D, #FF6B35)' }}
      />
    </span>
  )
}
