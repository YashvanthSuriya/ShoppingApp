"use client"

import { motion } from "framer-motion"
import { Heart, ShoppingCart, Star, Eye } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/store/cart-store"
import { useWishlistStore } from "@/store/wishlist-store"
import { useRouterStore } from "@/store/router-store"
import { formatCurrency, calculateDiscount, formatCompact } from "@/lib/format"
import type { Product } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => s.items.some((p) => p.id === product.id))
  const navigate = useRouterStore((s) => s.navigate)
  const { toast } = useToast()

  const discount = calculateDiscount(product.price, product.compareAtPrice)

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product, 1)
    toast({
      title: "Added to cart",
      description: `${product.name} × 1`,
    })
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleWishlist(product)
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: product.name,
    })
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -4 }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
      onClick={() => navigate({ name: "product", id: product.id })}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isNew && (
            <Badge className="bg-emerald-600 hover:bg-emerald-600">New</Badge>
          )}
          {product.isBestSeller && (
            <Badge className="bg-amber-600 hover:bg-amber-600">Bestseller</Badge>
          )}
          {discount > 0 && (
            <Badge variant="destructive">-{discount}%</Badge>
          )}
        </div>
        <button
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background"
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`}
          />
        </button>

        {/* Quick view */}
        <div className="absolute inset-x-2 bottom-2 flex translate-y-2 items-center gap-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <Button
            size="sm"
            className="flex-1"
            onClick={handleAdd}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="mr-1 h-4 w-4" />
            {product.stock === 0 ? "Sold out" : "Add"}
          </Button>
          <Button
            size="icon"
            variant="secondary"
            aria-label="Quick view"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation()
              navigate({ name: "product", id: product.id })
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-xs">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({formatCompact(product.reviewCount)})</span>
          </div>
        </div>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-base font-bold">{formatCurrency(product.price, product.currency)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatCurrency(product.compareAtPrice, product.currency)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
