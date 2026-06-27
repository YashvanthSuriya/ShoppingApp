"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Product } from "@/lib/types"

interface WishlistState {
  items: Product[]
  toggle: (product: Product) => void
  add: (product: Product) => void
  remove: (productId: string) => void
  clear: () => void
  has: (productId: string) => boolean
  count: () => number
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) => {
        const exists = get().items.some((p) => p.id === product.id)
        if (exists) {
          set({ items: get().items.filter((p) => p.id !== product.id) })
        } else {
          set({ items: [...get().items, product] })
        }
      },
      add: (product) => {
        if (!get().items.some((p) => p.id === product.id)) {
          set({ items: [...get().items, product] })
        }
      },
      remove: (productId) =>
        set({ items: get().items.filter((p) => p.id !== productId) }),
      clear: () => set({ items: [] }),
      has: (productId) => get().items.some((p) => p.id === productId),
      count: () => get().items.length,
    }),
    {
      name: "shopwave-wishlist",
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
