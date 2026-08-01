import { Star } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Karim A.',
    avatar: '🧑‍🎤',
    rating: 5,
    comment:
      "Ordered the anime pack and I'm obsessed. Quality is insane — they've been on my laptop for 6 months with zero peeling.",
    product: 'Anime Mega Pack',
    date: 'Jan 2025',
  },
  {
    id: 2,
    name: 'Sara M.',
    avatar: '👩‍💻',
    rating: 5,
    comment:
      'The laptop stickers are everything. Super vibrant, waterproof, and the packaging was cute af. Will order again!',
    product: 'Laptop Essentials Pack',
    date: 'Feb 2025',
  },
  {
    id: 3,
    name: 'Ahmed R.',
    avatar: '🎮',
    rating: 5,
    comment:
      'Got the gaming bundle for my controller and PS5. Looks absolutely sick. Shipping was super fast too.',
    product: 'Gaming Bundle',
    date: 'Mar 2025',
  },
  {
    id: 4,
    name: 'Nadia T.',
    avatar: '🌸',
    rating: 5,
    comment:
      "The cute collection is my fave. Got the kawaii pack and it made my water bottle look like a whole aesthetic.",
    product: 'Kawaii Cute Pack',
    date: 'Mar 2025',
  },
]

export default function CustomerReviews() {
  return (
    <section className="py-20 md:py-28 bg-[#0F0F0F]">
      <div className="container-store">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Real People, Real Stickers</p>
          <h2 className="heading-md text-white">What Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="glass-card p-5 flex flex-col gap-4 hover:border-brand-red/20 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={13} className={s <= review.rating ? 'text-brand-red fill-brand-red' : 'text-white/10'} />
                ))}
              </div>

              {/* Comment */}
              <p className="text-sm text-white/60 leading-relaxed flex-1">
                &ldquo;{review.comment}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <div className="text-2xl">{review.avatar}</div>
                <div>
                  <p className="text-sm font-display font-bold text-white">{review.name}</p>
                  <p className="text-xs text-white/25">{review.product} · {review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
