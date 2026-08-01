import type { Metadata } from 'next'
import { Suspense } from 'react'
import HeroSection from '@/components/store/HeroSection'
import FeaturedProducts from '@/components/store/FeaturedProducts'
import NewArrivals from '@/components/store/NewArrivals'
import BestSellers from '@/components/store/BestSellers'
import CategoriesSection from '@/components/store/CategoriesSection'
import WhyStickit from '@/components/store/WhyStickit'
import CustomerReviews from '@/components/store/CustomerReviews'
import Newsletter from '@/components/store/Newsletter'
import InstagramGallery from '@/components/store/InstagramGallery'

export const metadata: Metadata = {
  title: 'Stickit — Premium Stickers for Every Vibe',
  description: 'Shop 10,000+ premium stickers for laptops, gaming setups, phones, anime, and creators.',
}

function ProductSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div key={i} className="animate-pulse">
          <div className="skeleton aspect-square rounded-xl w-full mb-3" />
          <div className="skeleton h-3 w-1/3 mb-2" />
          <div className="skeleton h-4 w-3/4 mb-2" />
          <div className="skeleton h-4 w-1/4" />
        </div>
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <Suspense fallback={
        <section className="py-20 md:py-28">
          <div className="container-store"><ProductSkeleton /></div>
        </section>
      }>
        <FeaturedProducts />
      </Suspense>

      <CategoriesSection />

      <Suspense fallback={
        <section className="py-20 md:py-28 bg-[#0F0F0F]">
          <div className="container-store"><ProductSkeleton /></div>
        </section>
      }>
        <BestSellers />
      </Suspense>

      <WhyStickit />

      <Suspense fallback={
        <section className="py-20 md:py-28">
          <div className="container-store"><ProductSkeleton /></div>
        </section>
      }>
        <NewArrivals />
      </Suspense>

      <CustomerReviews />
      <Newsletter />
      <InstagramGallery />
    </>
  )
}
