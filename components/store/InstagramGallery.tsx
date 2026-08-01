import Image from 'next/image'
import Link from 'next/link'
import { Camera } from 'lucide-react'

const images = [
  'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&q=80',
  'https://images.unsplash.com/photo-1589139150005-cb6684703a58?w=400&q=80',
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80',
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80',
  'https://images.unsplash.com/photo-1605149363073-10d9e8dfb461?w=400&q=80',
]

export default function InstagramGallery() {
  return (
    <section className="py-24 bg-bg">
      <div className="container-store text-center mb-12">
        <p className="section-label justify-center mb-3">@STICKIT.STORE</p>
        <h2 className="display-lg text-white">TAG US TO BE FEATURED</h2>
      </div>
      <div className="flex w-full overflow-hidden">
        {images.map((src, i) => (
          <div key={i} className="relative w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 aspect-square shrink-0 group">
            <Image src={src} alt="Instagram post" fill className="object-cover" />
            <div className="absolute inset-0 bg-red/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center cursor-pointer">
              <Camera size={32} className="text-white mb-2" />
              <span className="font-display text-white text-xl tracking-wider">VIEW POST</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
