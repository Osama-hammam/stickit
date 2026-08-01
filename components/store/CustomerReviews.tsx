'use client'

import { Star, CheckCircle, Quote } from 'lucide-react'
import { useState } from 'react'

const reviews = [
  { id: 1, name: 'Omar K.', text: 'Bro these are insane. The waterproof coating is legit, my laptop looks fire now. Fast delivery too.', rating: 5, verified: true },
  { id: 2, name: 'Salma H.', text: 'The anime pack is EVERYTHING. Quality is 10/10 and they don’t leave that annoying sticky residue.', rating: 5, verified: true },
  { id: 3, name: 'Youssef M.', text: 'Stuck the JDM one on my car bumper. Survived the car wash and rain perfectly. Premium stuff.', rating: 5, verified: true },
  { id: 4, name: 'Nour A.', text: 'Ordered the gaming bundle. Colors are super vibrant, even better than the pictures. Definitely ordering again.', rating: 5, verified: true },
]

export default function CustomerReviews() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="py-24 bg-red border-b-4 border-black relative overflow-hidden">
      {/* Decorative text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] md:text-[300px] font-display text-black pointer-events-none select-none whitespace-nowrap opacity-10 mix-blend-overlay tracking-tighter">
        HYPE IS REAL
      </div>

      <div className="container-store relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 bg-white border-4 border-black p-6 md:p-8 shadow-[8px_8px_0px_#000] -rotate-1">
          <p className="section-label justify-center mb-4 bg-black text-white">DON'T TAKE OUR WORD FOR IT</p>
          <h2 className="display-lg text-black mb-4 drop-shadow-[4px_4px_0px_#FFEA00]">WHAT THE FAM SAYS</h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex p-2 border-2 border-black bg-white shadow-[2px_2px_0px_#000]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={24} strokeWidth={3} className="text-black fill-[#FFEA00]" />
              ))}
            </div>
            <span className="font-display text-4xl text-black">4.9/5</span>
          </div>
          <p className="body-md font-bold text-black mt-2">BASED ON 10,000+ HAPPY CUSTOMERS</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6 md:p-8 flex flex-col group transition-all"
              onMouseEnter={() => setHoveredId(r.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                transform: hoveredId === r.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredId === r.id ? '12px 12px 0px #000' : '6px 6px 0px #000',
              }}
            >
              <Quote size={36} className="text-black mb-6 group-hover:text-red transition-colors" />
              <div className="flex mb-4 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    strokeWidth={2}
                    className={i < r.rating ? 'text-black fill-[#FFEA00]' : 'text-black fill-gray-200'}
                  />
                ))}
              </div>
              <p className="body-lg text-black font-bold mb-6 flex-1">
                "{r.text}"
              </p>
              <div className="flex items-center justify-between border-t-4 border-black pt-4">
                <span className="font-display text-2xl text-black">{r.name}</span>
                {r.verified && (
                  <div className="flex items-center gap-1 text-black font-bold border-2 border-black px-2 py-1 bg-[#00FF88] shadow-[2px_2px_0px_#000]">
                    <CheckCircle size={14} strokeWidth={3} />
                    <span className="text-xs tracking-wider">VERIFIED</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
