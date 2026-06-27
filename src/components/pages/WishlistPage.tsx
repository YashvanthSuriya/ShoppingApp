"use client"

import { Heart, ShoppingBag, Trash2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useWishlistStore } from "@/store/wishlist-store"
import { useCartStore } from "@/store/cart-store"
import { useRouterStore } from "@/store/router-store"
import { ProductCard } from "@/components/products/ProductCard"
import { useToast } from "@/hooks/use-toast"

export function WishlistPage() {
  const items = useWishlistStore((s) => s.items)
  const remove = useWishlistStore((s) => s.remove)
  const addItem = useCartStore((s) => s.addItem)
  const navigate = useRouterStore((s) => s.navigate)
  const { toast } = useToast()

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-muted">
          <Heart className="h-9 w-9 text-muted-foreground" />
        </div>
        <div>
          <p className="text-xl font-semibold">Your wishlist is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Save items you love by tapping the heart icon.
          </p>
        </div>
        <Button onClick={() => navigate({ name: "catalog" })}>
          <ShoppingBag className="mr-2 h-4 w-4" />
          Discover Products
        </Button>
      </div>
    )
  }

  const moveToCart = (productId: string) => {
    const product = items.find((p) => p.id === productId)
    if (product) {
      addItem(product, 1)
      remove(productId)
      toast({
        title: "Moved to cart",
        description: product.name,
      })
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My Wishlist</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "items"} saved
          </p>
        </div>
        <Button variant="ghost" onClick={() => navigate({ name: "catalog" })}>
          Continue Shopping
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col"
            >
              <ProductCard product={p} />
              <div className="mt-2 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => moveToCart(p.id)}
                  disabled={p.stock === 0}
                >
                  Move to Cart
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => remove(p.id)}
                  aria-label="Remove from wishlist"
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
