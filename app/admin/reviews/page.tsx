import { createClient } from '@/lib/supabase/server'
import { Star } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Reviews' }

export default async function AdminReviewsPage() {
  const supabase = await createClient()
  const { data: reviews } = await supabase.from('reviews').select('*, product:products(name), profile:profiles(full_name)').order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase">Reviews</h1>
        <span className="badge badge-sale shadow-none bg-red text-white text-sm py-2 px-4">{reviews?.length ?? 0} TOTAL</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews?.map((r: any) => (
          <div key={r.id} className={`bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] transition-all ${r.approved ? '' : 'border-dashed'}`}>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="font-display font-bold text-black text-xl">{r.profile?.full_name ?? 'Anonymous'}</p>
                <p className="text-sm font-bold text-black/50">{r.product?.name}</p>
              </div>
              <div className="flex items-center gap-1 bg-black text-white p-1 border-2 border-black">
                {[1,2,3,4,5].map(s=><Star key={s} size={14} className={s<=r.rating?'text-[#FFEA00] fill-[#FFEA00]':'text-white/20'}/>)}
              </div>
            </div>
            {r.comment && <p className="text-base text-black font-bold leading-relaxed mb-6 border-l-4 border-red pl-4">&ldquo;{r.comment}&rdquo;</p>}
            <div className="flex items-center justify-between pt-4 border-t-2 border-black/10">
              <span className={`text-xs px-3 py-1.5 font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000] ${r.approved ? 'bg-[#00FF88] text-black' : 'bg-[#FFEA00] text-black'}`}>
                {r.approved ? 'Approved' : 'Pending'}
              </span>
              <span className="text-sm text-black/50 font-bold">{new Date(r.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
