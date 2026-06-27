"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Product, CartItem } from "@/lib/types"

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number, options?: { size?: string; color?: string }) => void
  removeItem: (productId: string, options?: { size?: string; color?: string }) => void
  updateQuantity: (productId: string, quantity: number, options?: { size?: string; color?: string }) => void
  clear: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  totalItems: () => number
  subtotal: () => number
  shipping: () => number
  tax: () => number
  total: () => number
}

function sameOptions(
  a: { selectedSize?: string; selectedColor?: string },
  b: { size?: string; color?: string },
): boolean {
  return (a.selectedSize ?? "") === (b.size ?? "") && (a.selectedColor ?? "") === (b.color ?? "")
}

const FREE_SHIPPING_THRESHOLD = 75
const FLAT_SHIPPING = 7.95
const TAX_RATE = 0.08

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, quantity = 1, options = {}) => {
        const state = get()
        const existing = state.items.find(
          (i) => i.product.id === product.id && sameOptions(i, options),
        )
        if (existing) {
          set({
            items: state.items.map((i) =>
              i.product.id === product.id && sameOptions(i, options)
                ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
                : i,
            ),
            isOpen: true,
          })
        } else {
          set({
            items: [
              ...state.items,
              {
                product,
                quantity: Math.min(quantity, product.stock),
                selectedSize: options.size,
                selectedColor: options.color,
              },
            ],
            isOpen: true,
          })
        }
      },
      removeItem: (productId, options = {}) => {
        set({
          items: get().items.filter(
            (i) => !(i.product.id === productId && sameOptions(i, options)),
          ),
        })
      },
      updateQuantity: (productId, quantity, options = {}) => {
        if (quantity <= 0) {
          get().removeItem(productId, options)
          return
        }
        set({
          items: get().items.map((i) =>
            i.product.id === productId && sameOptions(i, options)
              ? { ...i, quantity: Math.min(quantity, i.product.stock) }
              : i,
          ),
        })
      },
      clear: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      shipping: () => {
        const sub = get().subtotal()
        if (sub === 0) return 0
        return sub >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING
      },
      tax: () => get().subtotal() * TAX_RATE,
      total: () => get().subtotal() + get().shipping() + get().tax(),
    }),
    {
      name: "shopwave-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
)

export { FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING, TAX_RATE }
