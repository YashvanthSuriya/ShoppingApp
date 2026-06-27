"use client"

import { useRouterStore } from "@/store/router-store"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { CartDrawer } from "@/components/cart/CartDrawer"
import { HomePage } from "@/components/pages/HomePage"
import { CatalogPage } from "@/components/pages/CatalogPage"
import { ProductPage } from "@/components/pages/ProductPage"
import { CartPage } from "@/components/pages/CartPage"
import { CheckoutPage } from "@/components/pages/CheckoutPage"
import { WishlistPage } from "@/components/pages/WishlistPage"
import { AboutPage } from "@/components/pages/AboutPage"
import { ContactPage } from "@/components/pages/ContactPage"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  if (!visible) return null
  return (
    <Button
      variant="outline"
      size="icon"
      className="fixed bottom-6 right-6 z-30 h-11 w-11 rounded-full shadow-lg"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      ↑
    </Button>
  )
}

export default function Home() {
  const route = useRouterStore((s) => s.route)

  let content
  switch (route.name) {
    case "home":
      content = <HomePage />
      break
    case "catalog":
      content = (
        <CatalogPage
          key={`${route.category ?? ""}-${route.query ?? ""}`}
          initialCategory={route.category}
          initialQuery={route.query}
        />
      )
      break
    case "product":
      content = <ProductPage id={route.id} />
      break
    case "cart":
      content = <CartPage />
      break
    case "checkout":
      content = <CheckoutPage />
      break
    case "wishlist":
      content = <WishlistPage />
      break
    case "about":
      content = <AboutPage />
      break
    case "contact":
      content = <ContactPage />
      break
    default:
      content = <HomePage />
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{content}</main>
      <Footer />
      <CartDrawer />
      <BackToTop />
    </div>
  )
}
