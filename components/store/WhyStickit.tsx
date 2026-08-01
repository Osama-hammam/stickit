import { Zap, ShieldCheck, Droplet, Star } from 'lucide-react'

const features = [
  { icon: Droplet,     title: '100% WATERPROOF', desc: 'Rain, spills, or dishwasher? Our stickers survive it all.' },
  { icon: ShieldCheck, title: 'UV RESISTANT',    desc: 'Sunlight won\'t fade them. Bold colors that last for years.' },
  { icon: Zap,         title: 'EASY PEEL',       desc: 'Leaves no sticky residue. Change your vibe whenever.' },
  { icon: Star,        title: 'PREMIUM MATTE',   desc: 'Anti-glare, smooth finish that looks and feels expensive.' },
]

export default function WhyStickit() {
  return (
    <section className="py-24 relative overflow-hidden bg-white border-b-4 border-black">
      {/* Brutalist Grid Background */}
      <div 
        className="absolute inset-0 pointer-events-none z-0" 
        style={{
          backgroundImage: 'radial-gradient(#000 2px, transparent 2px)',
          backgroundSize: '40px 40px',
          opacity: 0.1
        }}
      />
      <div className="container-store relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 bg-red border-4 border-black p-6 md:p-8 shadow-[8px_8px_0px_#000] rotate-1">
          <p className="section-label justify-center mb-4 bg-black text-white">QUALITY FIRST</p>
          <h2 className="display-lg text-white mb-4 drop-shadow-[4px_4px_0px_#000]">BUILT TO LAST</h2>
          <p className="body-lg text-white font-bold">
            We don't do cheap paper stickers. Every design is printed on premium vinyl, coated, and cut to perfection. No bullshit, just quality.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6 md:p-8 text-center flex flex-col items-center group hover:-translate-y-2 hover:shadow-[10px_10px_0px_#000] transition-all cursor-crosshair">
              <div className="w-20 h-20 border-4 border-black bg-red flex items-center justify-center mb-6 text-white group-hover:bg-black group-hover:text-[#FFEA00] transition-colors duration-300 shadow-[4px_4px_0px_#000]">
                <f.icon size={36} strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-3xl text-black mb-3">{f.title}</h3>
              <p className="body-md text-black font-bold leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
