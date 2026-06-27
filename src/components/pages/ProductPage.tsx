"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import {
  Star,
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RefreshCw,
  Check,
  ChevronRight,
  Minus,
  Plus,
  Share2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductCard } from "@/components/products/ProductCard"
import {
  getProductById,
  getReviewsByProduct,
  getRelatedProducts,
  categories,
} from "@/lib/products-data"
import { useCartStore } from "@/store/cart-store"
import { useWishlistStore } from "@/store/wishlist-store"
import { useRouterStore } from "@/store/router-store"
import {
  formatCurrency,
  calculateDiscount,
  formatDate,
  formatCompact,
} from "@/lib/format"
import { useToast } from "@/hooks/use-toast"

interface ProductPageProps {
  id: string
}

export function ProductPage({ id }: ProductPageProps) {
  const product = getProductById(id)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { toast } = useToast()

  if (!product) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <p className="text-xl font-semibold">Product not found</p>
        <p className="text-sm text-muted-foreground">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => useRouterStore.getState().navigate({ name: "catalog" })}>
          Back to catalog
        </Button>
      </div>
    )
  }

  const reviews = getReviewsByProduct(product.id)
  const related = getRelatedProducts(product, 4)
  const category = categories.find((c) => c.id === product.category)
  const discount = calculateDiscount(product.price, product.compareAtPrice)

  const addItem = useCartStore.getState().addItem
  const toggleWishlist = useWishlistStore.getState().toggle
  const isWishlisted = useWishlistStore.getState().items.some((p) => p.id === product.id)
  const navigate = useRouterStore.getState().navigate

  const handleAdd = () => {
    addItem(product, quantity)
    toast({
      title: "Added to cart",
      description: `${product.name} × ${quantity}`,
    })
  }

  const handleBuyNow = () => {
    addItem(product, quantity)
    navigate({ name: "checkout" })
  }

  const handleWishlist = () => {
    toggleWishlist(product)
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: product.name,
    })
  }

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      }).catch(() => {})
    } else {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href)
        toast({ title: "Link copied to clipboard" })
      }
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <button onClick={() => navigate({ name: "home" })} className="hover:text-foreground">
          Home
        </button>
        <ChevronRight className="h-3 w-3" />
        <button
          onClick={() => navigate({ name: "catalog", category: product.category })}
          className="hover:text-foreground"
        >
          {category?.name}
        </button>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Images */}
        <div className="space-y-3">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted"
          >
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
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
          </motion.div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-colors ${
                    activeImage === i ? "border-primary" : "border-border hover:border-primary/50"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} - view ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <button
              onClick={() => navigate({ name: "catalog", category: product.category })}
              className="text-xs font-medium uppercase tracking-wide text-primary hover:underline"
            >
              {product.brand}
            </button>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{product.name}</h1>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-amber-500 text-amber-500"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
                <span className="ml-1 text-sm font-medium">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {formatCompact(product.reviewCount)} reviews
              </span>
              <span className="text-muted-foreground">·</span>
              <span className={`text-sm font-medium ${product.stock > 0 ? "text-emerald-600" : "text-destructive"}`}>
                {product.stock > 0 ? `In stock (${product.stock})` : "Sold out"}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatCurrency(product.price, product.currency)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">
                  {formatCurrency(product.compareAtPrice, product.currency)}
                </span>
                <Badge variant="destructive">Save {formatCurrency(product.compareAtPrice - product.price, product.currency)}</Badge>
              </>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {product.longDescription ?? product.description}
          </p>

          {/* Features */}
          <div className="space-y-2 rounded-lg border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Key Features</h3>
            <ul className="grid grid-cols-2 gap-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity + Add to cart */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-md border border-border">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-10 text-center text-sm font-medium">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              size="lg"
              className="flex-1 min-w-[140px]"
              onClick={handleAdd}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={handleBuyNow}
              disabled={product.stock === 0}
            >
              Buy Now
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="h-11 w-11"
              onClick={handleWishlist}
              aria-label="Toggle wishlist"
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="h-11 w-11"
              onClick={handleShare}
              aria-label="Share product"
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          <Separator />

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="space-y-1">
              <Truck className="mx-auto h-5 w-5 text-primary" />
              <p className="text-xs font-medium">Free shipping</p>
              <p className="text-xs text-muted-foreground">On orders $75+</p>
            </div>
            <div className="space-y-1">
              <RefreshCw className="mx-auto h-5 w-5 text-primary" />
              <p className="text-xs font-medium">30-day returns</p>
              <p className="text-xs text-muted-foreground">Hassle-free</p>
            </div>
            <div className="space-y-1">
              <ShieldCheck className="mx-auto h-5 w-5 text-primary" />
              <p className="text-xs font-medium">2-year warranty</p>
              <p className="text-xs text-muted-foreground">Manufacturer</p>
            </div>
          </div>

          {/* SKU */}
          <p className="text-xs text-muted-foreground">
            SKU: <span className="font-mono">{product.sku}</span>
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <Tabs defaultValue="description">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews ({reviews.length})
            </TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose prose-sm max-w-3xl">
              <p className="leading-relaxed text-muted-foreground">
                {product.longDescription ?? product.description}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The {product.name} is part of our curated {category?.name.toLowerCase()} collection,
                sourced from {product.brand} and backed by our commitment to quality.
                Each unit is inspected before shipping and comes with a 2-year manufacturer warranty.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Brand: <strong className="text-foreground">{product.brand}</strong></span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Category: <strong className="text-foreground">{category?.name}</strong>{product.subcategory ? ` · ${product.subcategory}` : ""}</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Tags: {product.tags.join(", ")}</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Stock: <strong className="text-foreground">{product.stock} units</strong> available</span>
                </li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="features" className="mt-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {product.features.map((f, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg border border-border p-4">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{f}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Engineered for performance and reliability.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No reviews yet. Be the first to share your experience.
                </p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                          {r.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{r.author}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(r.date)}</p>
                        </div>
                      </div>
                      {r.verified && (
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <Check className="h-3 w-3" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="mt-2 flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < r.rating
                              ? "fill-amber-500 text-amber-500"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-sm font-medium">{r.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{r.comment}</p>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="shipping" className="mt-6">
            <div className="prose prose-sm max-w-3xl space-y-3 text-muted-foreground">
              <p className="leading-relaxed">
                <strong className="text-foreground">Free standard shipping</strong> on orders over $75.
                Orders typically ship within 1-2 business days from our San Francisco warehouse.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">Express shipping</strong> available at checkout
                for an additional fee. Express orders placed before 2 PM PT ship same-day.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">International shipping</strong> available to 40+
                countries. Duties and taxes calculated at checkout.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">Returns:</strong> 30-day hassle-free returns.
                Items must be in original condition with tags attached. Refunds processed within
                5-7 business days of receipt.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
