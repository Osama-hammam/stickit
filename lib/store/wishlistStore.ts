'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { WishlistItem } from '@/types'

interface WishlistStore {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  isInWishlist: (id: string) => boolean
  toggleItem: (item: WishlistItem) => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item: WishlistItem) => {
        set((state) => {
          if (state.items.find((i) => i.id === item.id)) return state
          return { items: [...state.items, item] }
        })
      },

      removeItem: (id: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))
      },

      isInWishlist: (id: string) => {
        return get().items.some((item) => item.id === id)
      },

      toggleItem: (item: WishlistItem) => {
        const isIn = get().isInWishlist(item.id)
        if (isIn) {
          get().removeItem(item.id)
        } else {
          get().addItem(item)
        }
      },
    }),
    {
      name: 'stickit-wishlist',
    }
  )
)
