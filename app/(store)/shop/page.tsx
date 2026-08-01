import type { Metadata } from 'next'
import { Suspense } from 'react'
import ShopClient from '@/components/store/ShopClient'

export const metadata: Metadata = {
  title: 'Shop — All Stickers',
  description: 'Browse 10,000+ premium sticker designs. Filter by category, price, and more.',
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full" />
      </div>
    }>
      <ShopClient />
    </Suspense>
  )
}
