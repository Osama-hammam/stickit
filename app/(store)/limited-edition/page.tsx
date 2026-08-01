import { Suspense } from 'react'; import type { Metadata } from 'next'; import ShopClient from '@/components/store/ShopClient';
export const metadata: Metadata = { title: 'Limited Edition — Stickit' }
export default function LimitedEditionPage() {
  return <Suspense fallback={<div className="min-h-screen bg-brand-black flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full" /></div>}><ShopClient defaultCategory="limited-edition" pageTitle="Limited Edition" pageEmoji="⭐" pageDesc="Rare, exclusive drops. Once they're gone, they're gone." /></Suspense>
}
