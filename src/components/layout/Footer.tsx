"use client"

import { useRouterStore } from "@/store/router-store"
import { categories } from "@/lib/products-data"
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Github } from "lucide-react"

export function Footer() {
  const navigate = useRouterStore((s) => s.navigate)

  return (
    <footer className="mt-auto border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
                S
              </div>
              <span className="text-lg font-bold">ShopWave</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Curated products for modern living. From electronics to home
              essentials, we deliver quality with a seamless shopping experience.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigate({ name: "catalog" })}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  All Products
                </button>
              </li>
              {categories.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => navigate({ name: "catalog", category: c.id })}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigate({ name: "about" })}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate({ name: "contact" })}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact
                </button>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">Contact</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>123 Market Street, San Francisco, CA 94103</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+14155550100" className="hover:text-foreground">
                  +1 (415) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:hello@shopwave.example" className="hover:text-foreground">
                  hello@shopwave.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ShopWave. Built for the Full-Stack Capstone.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
