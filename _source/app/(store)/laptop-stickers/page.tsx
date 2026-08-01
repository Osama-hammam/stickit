import { Suspense } from 'react'
import type { Metadata } from 'next'
import ShopClient from '@/components/store/ShopClient'

export const metadata: Metadata = { title: 'Laptop Stickers — Stickit', description: 'Premium laptop stickers. Waterproof, durable, and bold.' }

export default function LaptopStickersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-black flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full" /></div>}>
      <ShopClient defaultCategory="laptop" pageTitle="Laptop Stickers" pageEmoji="💻" pageDesc="Personalize your laptop with premium vinyl stickers that last." />
    </Suspense>
  )
}
