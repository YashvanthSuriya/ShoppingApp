"use client"

import { useRouterStore } from "@/store/router-store"
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  User,
  ChevronRight,
} from "lucide-react"
import { useCartStore } from "@/store/cart-store"
import { useWishlistStore } from "@/store/wishlist-store"
import { categories } from "@/lib/products-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useState, useCallback } from "react"
import type { ProductCategory } from "@/lib/types"

export function Header() {
  const navigate = useRouterStore((s) => s.navigate)
  const route = useRouterStore((s) => s.route)
  const totalItems = useCartStore((s) => s.totalItems)
  const toggleCart = useCartStore((s) => s.toggleCart)
  const wishlistCount = useWishlistStore((s) => s.items.length)
  const [searchValue, setSearchValue] = useState(
    route.name === "catalog" ? route.query ?? "" : "",
  )
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const submitSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      navigate({ name: "catalog", query: searchValue.trim() || undefined })
    },
    [searchValue, navigate],
  )

  const goCategory = (cat: ProductCategory) => {
    navigate({ name: "catalog", category: cat })
    setMobileNavOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile nav trigger */}
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle className="text-left">Browse</SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-1">
              <button
                onClick={() => {
                  navigate({ name: "home" })
                  setMobileNavOpen(false)
                }}
                className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent"
              >
                Home
                <ChevronRight className="h-4 w-4 opacity-50" />
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => goCategory(c.id)}
                  className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent"
                >
                  {c.name}
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </button>
              ))}
              <div className="my-2 h-px bg-border" />
              <button
                onClick={() => {
                  navigate({ name: "wishlist" })
                  setMobileNavOpen(false)
                }}
                className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent"
              >
                Wishlist
                {wishlistCount > 0 && (
                  <Badge variant="secondary">{wishlistCount}</Badge>
                )}
              </button>
              <button
                onClick={() => {
                  navigate({ name: "about" })
                  setMobileNavOpen(false)
                }}
                className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent"
              >
                About
              </button>
              <button
                onClick={() => {
                  navigate({ name: "contact" })
                  setMobileNavOpen(false)
                }}
                className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent"
              >
                Contact
              </button>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <button
          onClick={() => navigate({ name: "home" })}
          className="flex shrink-0 items-center gap-2"
        >
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground font-bold">
            S
          </div>
          <span className="hidden text-lg font-bold tracking-tight sm:inline">
            ShopWave
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          <button
            onClick={() => navigate({ name: "home" })}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
          >
            Home
          </button>
          <button
            onClick={() => navigate({ name: "catalog" })}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
          >
            All Products
          </button>
          {categories.slice(0, 5).map((c) => (
            <button
              key={c.id}
              onClick={() => navigate({ name: "catalog", category: c.id })}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
            >
              {c.name}
            </button>
          ))}
        </nav>

        {/* Search */}
        <form
          onSubmit={submitSearch}
          className="relative ml-auto hidden max-w-sm flex-1 md:block"
        >
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search products..."
            className="pl-9"
            aria-label="Search products"
          />
        </form>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ name: "wishlist" })}
            aria-label="Wishlist"
            className="relative"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {wishlistCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleCart}
            aria-label="Open cart"
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems() > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {totalItems()}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile search row */}
      <form
        onSubmit={submitSearch}
        className="relative px-4 pb-3 md:hidden"
      >
        <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search products..."
          className="pl-9"
          aria-label="Search products"
        />
      </form>
    </header>
  )
}
