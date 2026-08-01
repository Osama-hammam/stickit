'use client'

export default function Newsletter() {
  return (
    <section className="py-24 bg-red text-white overflow-hidden relative">
      <div className="absolute inset-0 noise-overlay opacity-10" />
      <div className="absolute -left-20 -top-20 text-[300px] opacity-10 font-display pointer-events-none select-none">
        DROP
      </div>
      <div className="absolute -right-20 -bottom-20 text-[300px] opacity-10 font-display pointer-events-none select-none">
        SOON
      </div>
      
      <div className="container-store relative z-10 text-center max-w-3xl mx-auto">
        <h2 className="display-xl mb-4 text-white">DON'T MISS OUT</h2>
        <p className="body-lg text-white/90 mb-8 max-w-xl mx-auto">
          Get notified about exclusive drops, limited edition collabs, and secret sales. No spam, just fire stickers.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 px-5 py-4 bg-black/20 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:border-white/60 focus:bg-black/30 font-display text-xl rounded-sm transition-colors"
          />
          <button type="submit" className="px-8 py-4 bg-black text-white font-display text-xl rounded-sm hover:bg-black/80 transition-colors cursor-pointer">
            JOIN NOW
          </button>
        </form>
      </div>
    </section>
  )
}
