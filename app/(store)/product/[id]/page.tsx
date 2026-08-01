import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import ProductDetailClient from '@/components/store/ProductDetailClient'

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('products').select('name, description').eq('id', id).single()
  return {
    title: data?.name ?? 'Product',
    description: data?.description ?? 'Premium sticker from Stickit.',
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('products')
    .select('*, product_images(*), product_variants(*), reviews(*, profile:profiles(*))')
    .eq('id', id)
    .single()

  if (!product) notFound()

  const { data: related } = await supabase
    .from('products')
    .select('*, product_images(*)')
    .eq('category', product.category)
    .neq('id', id)
    .limit(4)

  return <ProductDetailClient product={product as any} related={related as any ?? []} />
}
