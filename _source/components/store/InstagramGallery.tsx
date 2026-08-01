const galleryItems = [
  { emoji: '💻', label: 'Laptop Setup',  bg: 'from-blue-900/40 to-blue-950/80'   },
  { emoji: '🎮', label: 'Gaming Rig',    bg: 'from-green-900/40 to-green-950/80'  },
  { emoji: '📱', label: 'Phone Wrap',    bg: 'from-purple-900/40 to-purple-950/80'},
  { emoji: '🚗', label: 'Car Sticker',   bg: 'from-yellow-900/40 to-yellow-950/80'},
  { emoji: '⛩️', label: 'Anime Pack',   bg: 'from-pink-900/40 to-pink-950/80'    },
  { emoji: '🌸', label: 'Kawaii Vibes',  bg: 'from-rose-900/40 to-rose-950/80'   },
  { emoji: '⚡', label: 'Streetwear',    bg: 'from-orange-900/40 to-orange-950/80'},
  { emoji: '🔥', label: 'Limited Drop',  bg: 'from-red-900/40 to-red-950/80'     },
  { emoji: '🐉', label: 'Dragon Series', bg: 'from-indigo-900/40 to-indigo-950/80'},
]

export default function InstagramGallery() {
  return (
    <section className="py-20 md:py-28 bg-[#0F0F0F]">
      <div className="container-store">
        <div className="text-center mb-12">
          <p className="section-label mb-3">@stickit.store</p>
          <h2 className="heading-md text-white">Show Off Your Stickit</h2>
          <p className="text-white/40 mt-3 text-sm">Tag us to be featured</p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`group relative aspect-square rounded-xl bg-gradient-to-br ${item.bg} border border-white/5 overflow-hidden cursor-pointer hover:scale-[1.03] hover:border-brand-red/30 transition-all duration-300 ${
                i === 0 || i === 4 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <span className={`${i === 0 || i === 4 ? 'text-6xl' : 'text-3xl'} opacity-60 group-hover:opacity-90 group-hover:scale-110 transition-all duration-300`}>
                  {item.emoji}
                </span>
                <span className="text-xs text-white/40 group-hover:text-white/70 transition-colors font-display font-semibold opacity-0 group-hover:opacity-100">
                  {item.label}
                </span>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://instagram.com/stickit.store"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm px-6 py-3 inline-flex"
          >
            Follow @stickit.store
          </a>
        </div>
      </div>
    </section>
  )
}
