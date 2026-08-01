'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

interface OrderData {
  customer_name: string
  phone: string
  address: string
  city: string
  notes?: string
  total: number
  coupon_code?: string | null
  discount_amount?: number
  items: Array<{
    product_id: string
    quantity: number
    price: number
    variant: string
  }>
}

export async function createOrder(data: OrderData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: order, error } = await supabase
    .from('orders')
    .insert({
      user_id: user?.id ?? null,
      customer_name: data.customer_name,
      phone: data.phone,
      address: data.address,
      city: data.city,
      notes: data.notes ?? null,
      total: data.total,
      status: 'pending',
      coupon_code: data.coupon_code ?? null,
      discount_amount: data.discount_amount ?? 0,
    })
    .select()
    .single()

  if (error || !order) {
    throw new Error('Failed to create order')
  }

  const orderItems = data.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    price: item.price,
    variant: item.variant,
  }))

  await supabase.from('order_items').insert(orderItems)

  return order.id
}
