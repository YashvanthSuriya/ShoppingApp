"use client"

import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  SlidersHorizontal,
  X,
  Star,
  ChevronDown,
  Search,
  PackageSearch,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ProductCard } from "@/components/products/ProductCard"
import {
  products,
  categories,
  brands,
  priceBounds,
} from "@/lib/products-data"
import { useRouterStore } from "@/store/router-store"
import { formatCurrency } from "@/lib/format"
import type { ProductCategory, SortOption } from "@/lib/types"

interface CatalogPageProps {
  initialCategory?: ProductCategory
  initialQuery?: string
}

const ITEMS_PER_PAGE = 12

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Highest Rated",
  newest: "Newest",
  "name-asc": "Name: A to Z",
}

export function CatalogPage({ initialCategory, initialQuery }: CatalogPageProps) {
  const navigate = useRouterStore((s) => s.navigate)

  // Filter state
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(
    initialCategory ? [initialCategory] : [],
  )
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>(priceBounds)
  const [minRating, setMinRating] = useState(0)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState<SortOption>("featured")
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)
  const [searchInput, setSearchInput] = useState(initialQuery ?? "")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const activeQuery = (initialQuery ?? "").trim().toLowerCase()

  const filtered = useMemo(() => {
    let result = products.slice()
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category))
    }
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand))
    }
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    )
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating)
    }
    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0)
    }
    if (activeQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(activeQuery) ||
          p.description.toLowerCase().includes(activeQuery) ||
          p.brand.toLowerCase().includes(activeQuery) ||
          p.tags.some((t) => t.toLowerCase().includes(activeQuery)),
      )
    }
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        break
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "featured":
      default:
        result.sort(
          (a, b) =>
            Number(b.isFeatured ?? false) - Number(a.isFeatured ?? false) ||
            b.rating - a.rating,
        )
    }
    return result
  }, [selectedCategories, selectedBrands, priceRange, minRating, inStockOnly, sort, activeQuery])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (priceRange[0] !== priceBounds[0] || priceRange[1] !== priceBounds[1] ? 1 : 0)

  const toggleCategory = (cat: ProductCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    )
    setVisibleCount(ITEMS_PER_PAGE)
  }

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    )
    setVisibleCount(ITEMS_PER_PAGE)
  }

  const clearAll = () => {
    setSelectedCategories([])
    setSelectedBrands([])
    setPriceRange(priceBounds)
    setMinRating(0)
    setInStockOnly(false)
    setSearchInput("")
    navigate({ name: "catalog" })
    setVisibleCount(ITEMS_PER_PAGE)
  }

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate({ name: "catalog", query: searchInput.trim() || undefined })
  }

  const FiltersContent = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Categories</h3>
        <div className="space-y-2">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${c.id}`}
                checked={selectedCategories.includes(c.id)}
                onCheckedChange={() => toggleCategory(c.id)}
              />
              <Label
                htmlFor={`cat-${c.id}`}
                className="cursor-pointer text-sm font-normal"
              >
                {c.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Price Range</h3>
        <Slider
          min={priceBounds[0]}
          max={priceBounds[1]}
          step={10}
          value={priceRange}
          onValueChange={(v) => setPriceRange([v[0], v[1]] as [number, number])}
          className="my-2"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatCurrency(priceRange[0])}</span>
          <span>{formatCurrency(priceRange[1])}</span>
        </div>
      </div>

      <Separator />

      {/* Brands */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Brands</h3>
        <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
          {brands.map((b) => (
            <div key={b} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${b}`}
                checked={selectedBrands.includes(b)}
                onCheckedChange={() => toggleBrand(b)}
              />
              <Label
                htmlFor={`brand-${b}`}
                className="cursor-pointer text-sm font-normal"
              >
                {b}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Rating */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Minimum Rating</h3>
        <div className="space-y-2">
          {[0, 3, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
                minRating === r
                  ? "bg-accent font-medium"
                  : "hover:bg-accent/50"
              }`}
            >
              {r === 0 ? (
                <span>Any rating</span>
              ) : (
                <>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < Math.floor(r)
                            ? "fill-amber-500 text-amber-500"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span>& up</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Availability */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="in-stock"
            checked={inStockOnly}
            onCheckedChange={(v) => setInStockOnly(Boolean(v))}
          />
          <Label htmlFor="in-stock" className="cursor-pointer text-sm font-normal">
            In stock only
          </Label>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button variant="outline" className="w-full" onClick={clearAll}>
          Clear all filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">
          {selectedCategories.length === 1
            ? categories.find((c) => c.id === selectedCategories[0])?.name
            : activeQuery
              ? `Results for "${initialQuery}"`
              : "All Products"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "product" : "products"} available
        </p>
      </div>

      {/* Search bar */}
      <form onSubmit={onSearchSubmit} className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Refine your search..."
          className="pl-9"
        />
      </form>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {activeFilterCount}
                  </Badge>
                )}
              </h2>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>
            {FiltersContent}
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle className="flex items-center justify-between">
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                      <button
                        onClick={clearAll}
                        className="text-xs font-normal text-muted-foreground hover:text-foreground"
                      >
                        Clear all
                      </button>
                    )}
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-4">{FiltersContent}</div>
              </SheetContent>
            </Sheet>

            <p className="hidden text-sm text-muted-foreground sm:block">
              Showing {visible.length} of {filtered.length}
            </p>

            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-sm text-muted-foreground sm:inline">
                Sort:
              </span>
              <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
                <SelectTrigger className="w-[180px]" size="sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(sortLabels).map(([v, label]) => (
                    <SelectItem key={v} value={v}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {selectedCategories.map((c) => {
                const info = categories.find((cat) => cat.id === c)
                return (
                  <Badge key={c} variant="secondary" className="gap-1">
                    {info?.name}
                    <button onClick={() => toggleCategory(c)} aria-label={`Remove ${info?.name}`}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )
              })}
              {selectedBrands.map((b) => (
                <Badge key={b} variant="secondary" className="gap-1">
                  {b}
                  <button onClick={() => toggleBrand(b)} aria-label={`Remove ${b}`}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {minRating > 0 && (
                <Badge variant="secondary" className="gap-1">
                  {minRating}★ & up
                  <button onClick={() => setMinRating(0)} aria-label="Remove rating filter">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {inStockOnly && (
                <Badge variant="secondary" className="gap-1">
                  In stock
                  <button onClick={() => setInStockOnly(false)} aria-label="Remove in-stock filter">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}

          {/* Grid */}
          {visible.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border py-20 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-muted">
                <PackageSearch className="h-7 w-7 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">No products found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your filters or search terms.
                </p>
              </div>
              {activeFilterCount > 0 && (
                <Button variant="outline" onClick={clearAll}>
                  Clear all filters
                </Button>
              )}
            </div>
          ) : (
            <>
              <motion.div
                layout
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {visible.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </AnimatePresence>
              </motion.div>

              {hasMore && (
                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                  >
                    Load more ({filtered.length - visibleCount} remaining)
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
