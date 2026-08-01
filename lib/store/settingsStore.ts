'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsStore {
  freeShippingThreshold: number
  shippingCost: number
  getShippingCost: (subtotal: number) => number
  setFreeShippingThreshold: (value: number) => void
  setShippingCost: (value: number) => void
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      freeShippingThreshold: 500,
      shippingCost: 50,

      getShippingCost: (subtotal: number) => {
        return subtotal >= get().freeShippingThreshold ? 0 : get().shippingCost
      },

      setFreeShippingThreshold: (value: number) => {
        set({ freeShippingThreshold: value })
      },

      setShippingCost: (value: number) => {
        set({ shippingCost: value })
      },
    }),
    {
      name: 'stickit-settings',
    }
  )
)
