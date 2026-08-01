import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const categories = [
  { id: 'laptop-stickers', title: 'LAPTOP',   img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80', color: '#FF0000' },
  { id: 'gaming', title: 'GAMING',   img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80', color: '#FF0000' },
  { id: 'anime',  title: 'ANIME',    img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&q=80', color: '#FF0000' },
  { id: 'cars',   title: 'CARS',     img: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80', color: '#FF0000' },
]

export default function CategoriesSection() {
  return (
    <section className="py-24 bg-red border-b-4 border-black">
      <div className="container-store">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="section-label mb-3 bg-white text-black">VIBE CHECK</p>
            <h2 className="display-lg text-black drop-shadow-[4px_4px_0px_#fff]">SHOP BY CATEGORY</h2>
          </div>
          <Link href="/shop" className="btn-outline hidden sm:flex bg-[#FFEA00]">
            VIEW ALL <ArrowRight size={24} strokeWidth={3} className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {categories.map((c) => (
            <Link key={c.id} href={`/${c.id}`} className="group relative h-[280px] sm:h-[360px] md:h-[480px] border-4 border-black shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1 transition-all overflow-hidden block bg-black">
              <Image src={c.img} alt={c.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent">
                <h3 className="display-md text-white mb-2 group-hover:text-[#FFEA00] transition-colors">{c.title}</h3>
                <div className="flex items-center text-white font-bold opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  EXPLORE <ArrowRight size={20} strokeWidth={3} className="ml-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
