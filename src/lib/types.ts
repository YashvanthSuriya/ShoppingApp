// Core domain types for the e-commerce product catalog

export interface Product {
  id: string
  name: string
  description: string
  longDescription?: string
  price: number
  compareAtPrice?: number
  currency: string
  category: ProductCategory
  subcategory?: string
  brand: string
  images: string[]
  rating: number
  reviewCount: number
  stock: number
  sku: string
  tags: string[]
  features: string[]
  isNew?: boolean
  isFeatured?: boolean
  isBestSeller?: boolean
  createdAt: string
}

export type ProductCategory =
  | "electronics"
  | "fashion"
  | "home"
  | "beauty"
  | "sports"
  | "books"
  | "toys"
  | "grocery"

export interface CategoryInfo {
  id: ProductCategory
  name: string
  description: string
  icon: string
  image: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  title: string
  comment: string
  date: string
  verified: boolean
}

export interface FilterState {
  categories: ProductCategory[]
  brands: string[]
  priceRange: [number, number]
  minRating: number
  inStockOnly: boolean
  tags: string[]
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "newest"
  | "name-asc"

export type Route =
  | { name: "home" }
  | { name: "catalog"; category?: ProductCategory; query?: string }
  | { name: "product"; id: string }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "wishlist" }
  | { name: "about" }
  | { name: "contact" }
