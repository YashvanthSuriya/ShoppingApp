"use client"

import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCartStore, FREE_SHIPPING_THRESHOLD } from "@/store/cart-store"
import { useRouterStore } from "@/store/router-store"
import { formatCurrency } from "@/lib/format"

export function CartPage() {
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const subtotal = useCartStore((s) => s.subtotal())
  const shipping = useCartStore((s) => s.shipping())
  const tax = useCartStore((s) => s.tax())
  const total = useCartStore((s) => s.total())
  const navigate = useRouterStore((s) => s.navigate)

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-muted">
          <ShoppingBag className="h-9 w-9 text-muted-foreground" />
        </div>
        <div>
          <p className="text-xl font-semibold">Your cart is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Looks like you haven't added anything yet. Let's fix that.
          </p>
        </div>
        <Button onClick={() => navigate({ name: "catalog" })}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Continue Shopping
        </Button>
      </div>
    )
  }

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.selectedSize ?? ""}-${item.selectedColor ?? ""}`}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-4 border-b border-border p-4 last:border-b-0"
                >
                  <button
                    onClick={() => navigate({ name: "product", id: item.product.id })}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border border-border bg-muted"
                  >
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {item.product.brand}
                        </p>
                        <button
                          onClick={() => navigate({ name: "product", id: item.product.id })}
                          className="text-left text-sm font-semibold leading-snug hover:underline"
                        >
                          {item.product.name}
                        </button>
                        {(item.selectedSize || item.selectedColor) && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.selectedSize && `Size: ${item.selectedSize}`}
                            {item.selectedSize && item.selectedColor && " · "}
                            {item.selectedColor && `Color: ${item.selectedColor}`}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-muted-foreground">
                          SKU: <span className="font-mono">{item.product.sku}</span>
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          removeItem(item.product.id, {
                            size: item.selectedSize,
                            color: item.selectedColor,
                          })
                        }
                        className="text-muted-foreground hover:text-destructive"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1,
                              { size: item.selectedSize, color: item.selectedColor },
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </Button>
                        <span className="w-10 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1,
                              { size: item.selectedSize, color: item.selectedColor },
                            )
                          }
                          disabled={item.quantity >= item.product.stock}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">
                          {formatCurrency(item.product.price * item.quantity, item.product.currency)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatCurrency(item.product.price, item.product.currency)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-4">
            <Button variant="ghost" onClick={() => navigate({ name: "catalog" })}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

            {remainingForFreeShipping > 0 ? (
              <div className="mb-4 rounded-md bg-primary/5 p-3 text-xs">
                Add <strong>{formatCurrency(remainingForFreeShipping)}</strong> more to qualify for free shipping.
              </div>
            ) : (
              <div className="mb-4 rounded-md bg-emerald-50 p-3 text-xs font-medium text-emerald-700">
                You've unlocked free shipping!
              </div>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                <span className="font-medium">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Tax</span>
                <span className="font-medium">{formatCurrency(tax)}</span>
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <Button
              className="mt-5 w-full"
              size="lg"
              onClick={() => navigate({ name: "checkout" })}
            >
              Proceed to Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              Secure checkout · 256-bit SSL encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
