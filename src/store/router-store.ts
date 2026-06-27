"use client"

import { create } from "zustand"
import type { Route, ProductCategory } from "@/lib/types"

interface RouterState {
  route: Route
  navigate: (route: Route) => void
  goHome: () => void
  goCatalog: (opts?: { category?: ProductCategory; query?: string }) => void
  goProduct: (id: string) => void
  goCart: () => void
  goCheckout: () => void
  goWishlist: () => void
  goAbout: () => void
  goContact: () => void
}

function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, "")
  if (!clean) return { name: "home" }
  const [path, queryString] = clean.split("?")
  const segments = path.split("/").filter(Boolean)
  const params = new URLSearchParams(queryString ?? "")

  switch (segments[0]) {
    case "catalog": {
      const category = (params.get("category") || undefined) as ProductCategory | undefined
      const query = params.get("q") || undefined
      return { name: "catalog", category, query }
    }
    case "product":
      return segments[1] ? { name: "product", id: segments[1] } : { name: "home" }
    case "cart":
      return { name: "cart" }
    case "checkout":
      return { name: "checkout" }
    case "wishlist":
      return { name: "wishlist" }
    case "about":
      return { name: "about" }
    case "contact":
      return { name: "contact" }
    default:
      return { name: "home" }
  }
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case "home":
      return "#/"
    case "catalog": {
      const params = new URLSearchParams()
      if (route.category) params.set("category", route.category)
      if (route.query) params.set("q", route.query)
      const qs = params.toString()
      return qs ? `#/catalog?${qs}` : "#/catalog"
    }
    case "product":
      return `#/product/${route.id}`
    case "cart":
      return "#/cart"
    case "checkout":
      return "#/checkout"
    case "wishlist":
      return "#/wishlist"
    case "about":
      return "#/about"
    case "contact":
      return "#/contact"
  }
}

const initialRoute: Route =
  typeof window !== "undefined"
    ? parseHash(window.location.hash)
    : { name: "home" }

export const useRouterStore = create<RouterState>((set, get) => ({
  route: initialRoute,
  navigate: (route) => {
    if (typeof window !== "undefined") {
      const hash = routeToHash(route)
      if (window.location.hash !== hash) {
        window.location.hash = hash
      }
    }
    set({ route })
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  },
  goHome: () => get().navigate({ name: "home" }),
  goCatalog: (opts) => get().navigate({ name: "catalog", ...opts }),
  goProduct: (id) => get().navigate({ name: "product", id }),
  goCart: () => get().navigate({ name: "cart" }),
  goCheckout: () => get().navigate({ name: "checkout" }),
  goWishlist: () => get().navigate({ name: "wishlist" }),
  goAbout: () => get().navigate({ name: "about" }),
  goContact: () => get().navigate({ name: "contact" }),
}))

// Hash listener — keep store in sync when the user uses back/forward buttons
if (typeof window !== "undefined") {
  window.addEventListener("hashchange", () => {
    useRouterStore.setState({ route: parseHash(window.location.hash) })
    window.scrollTo({ top: 0, behavior: "smooth" })
  })
}
