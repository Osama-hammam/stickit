import { createClient } from '@/lib/supabase/server'
import { Star } from 'lucide-react'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Admin — Reviews' }
export default async function AdminReviewsPage() {
  const supabase = await createClient()
  const { data: reviews } = await supabase.from('reviews').select('*, product:products(name), profile:profiles(full_name)').order('created_at', { ascending: false })
  return (
    <div>
      <div className="flex items-center justify-between mb-8"><h1 className="heading-md text-white">Reviews</h1><span className="badge-hot">{reviews?.length ?? 0} total</span></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews?.map((r: any) => (
          <div key={r.id} className={`glass-card p-5 ${r.approved ? '' : 'border-yellow-400/20'}`}>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="font-display font-bold text-white text-sm">{r.profile?.full_name ?? 'Anonymous'}</p>
                <p className="text-xs text-white/30">{r.product?.name}</p>
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s=><Star key={s} size={11} className={s<=r.rating?'text-brand-red fill-brand-red':'text-white/10'}/>)}
              </div>
            </div>
            {r.comment && <p className="text-sm text-white/50 leading-relaxed mb-3">&ldquo;{r.comment}&rdquo;</p>}
            <div className="flex items-center justify-between">
              <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${r.approved?'bg-green-400/10 text-green-400':'bg-yellow-400/10 text-yellow-400'}`}>{r.approved?'Approved':'Pending'}</span>
              <span className="text-xs text-white/20">{new Date(r.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
