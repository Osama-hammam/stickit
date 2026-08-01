'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem } from '@/types'

interface CartStore {
  items: CartItem[]
  couponCode: string | null
  discountPercentage: number
  addItem: (item: CartItem) => void
  removeItem: (id: string, variant: string) => void
  updateQuantity: (id: string, variant: string, quantity: number) => void
  clearCart: () => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  getTotal: () => number
  getSubtotal: () => number
  getDiscountAmount: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      discountPercentage: 0,

      addItem: (newItem: CartItem) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.id === newItem.id && item.variant === newItem.variant
          )

          if (existingIndex >= 0) {
            const items = [...state.items]
            const existing = items[existingIndex]
            items[existingIndex] = {
              ...existing,
              quantity: Math.min(existing.quantity + newItem.quantity, existing.stock),
            }
            return { items }
          }

          return { items: [...state.items, newItem] }
        })
      },

      removeItem: (id: string, variant: string) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.id === id && item.variant === variant)
          ),
        }))
      },

      updateQuantity: (id: string, variant: string, quantity: number) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && item.variant === variant
              ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
              : item
          ),
        }))
      },

      clearCart: () => set({ items: [], couponCode: null, discountPercentage: 0 }),

      applyCoupon: (code: string, discount: number) => {
        set({ couponCode: code, discountPercentage: discount })
      },

      removeCoupon: () => set({ couponCode: null, discountPercentage: 0 }),

      getSubtotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.sale_price ?? item.price
          return total + price * item.quantity
        }, 0)
      },

      getDiscountAmount: () => {
        const subtotal = get().getSubtotal()
        return (subtotal * get().discountPercentage) / 100
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const discount = get().getDiscountAmount()
        return subtotal - discount
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'stickit-cart',
    }
  )
)
