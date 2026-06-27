"use client"

import { useRouterStore } from "@/store/router-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/products/ProductCard"
import {
  getFeaturedProducts,
  getBestSellers,
  getNewArrivals,
  categories,
} from "@/lib/products-data"
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCw,
  Headphones,
  Sparkles,
} from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import type { ProductCategory } from "@/lib/types"

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $75. Fast 2-3 day delivery nationwide.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "256-bit SSL encryption protects every transaction.",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    description: "Not satisfied? Return within 30 days for a full refund.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Real humans ready to help, whenever you need it.",
  },
]

export function HomePage() {
  const navigate = useRouterStore((s) => s.navigate)
  const featured = getFeaturedProducts(8)
  const bestSellers = getBestSellers(4)
  const newArrivals = getNewArrivals(4)

  const goCategory = (cat: ProductCategory) => {
    navigate({ name: "catalog", category: cat })
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-background to-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <Badge variant="secondary" className="gap-1">
                <Sparkles className="h-3 w-3" />
                New season collection live
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Curated products,{" "}
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  effortless shopping
                </span>
              </h1>
              <p className="max-w-prose text-lg text-muted-foreground">
                ShopWave brings together premium electronics, fashion, home goods,
                and more from trusted brands. Discover thoughtfully designed
                products backed by a seamless checkout experience.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => navigate({ name: "catalog" })}
                >
                  Shop All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => goCategory("electronics")}
                >
                  Explore Electronics
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4 text-sm">
                <div>
                  <p className="text-2xl font-bold">24+</p>
                  <p className="text-muted-foreground">Premium products</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-muted-foreground">Categories</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="text-2xl font-bold">4.7★</p>
                  <p className="text-muted-foreground">Avg. rating</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted lg:aspect-[4/5]"
            >
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
                alt="Featured shopping collection"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Shop by Category</h2>
            <p className="mt-1 text-muted-foreground">
              Find exactly what you need across eight curated departments.
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate({ name: "catalog" })}
            className="hidden sm:inline-flex"
          >
            View all
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              onClick={() => goCategory(c.id)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-card text-left"
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-sm font-semibold text-white">{c.name}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-white/70">
                  {c.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Featured Products</h2>
              <p className="mt-1 text-muted-foreground">
                Handpicked favorites our customers love.
              </p>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate({ name: "catalog" })}
              className="hidden sm:inline-flex"
            >
              View all
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Best Sellers</h2>
          <p className="mt-1 text-muted-foreground">
            The most-loved products this month.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold sm:text-3xl">New Arrivals</h2>
            <p className="mt-1 text-muted-foreground">
              Fresh inventory added weekly.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 sm:p-12">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
              Join the ShopWave newsletter
            </h2>
            <p className="mt-2 text-primary-foreground/80">
              Get early access to sales, new arrivals, and exclusive subscriber
              discounts. No spam, ever.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                placeholder="you@example.com"
                required
                className="flex-1 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
              />
              <Button type="submit" variant="secondary">
                Subscribe
              </Button>
            </form>
          </div>
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="absolute -bottom-12 right-12 h-48 w-48 rounded-full bg-primary-foreground/10 blur-3xl" />
        </div>
      </section>
    </div>
  )
}
