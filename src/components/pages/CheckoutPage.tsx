"use client"

import { useState, FormEvent } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Check, CreditCard, Lock, ShieldCheck, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCartStore } from "@/store/cart-store"
import { useRouterStore } from "@/store/router-store"
import { formatCurrency } from "@/lib/format"
import { useToast } from "@/hooks/use-toast"

type Step = "info" | "payment" | "complete"

export function CheckoutPage() {
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.subtotal())
  const shipping = useCartStore((s) => s.shipping())
  const tax = useCartStore((s) => s.tax())
  const total = useCartStore((s) => s.total())
  const clear = useCartStore((s) => s.clear)
  const navigate = useRouterStore((s) => s.navigate)
  const { toast } = useToast()

  const [step, setStep] = useState<Step>("info")
  const [shippingMethod, setShippingMethod] = useState("standard")
  const [paymentMethod, setPaymentMethod] = useState("card")

  if (items.length === 0 && step !== "complete") {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <p className="text-xl font-semibold">Your cart is empty</p>
        <p className="text-sm text-muted-foreground">
          Add items to your cart before checking out.
        </p>
        <Button onClick={() => navigate({ name: "catalog" })}>Browse Products</Button>
      </div>
    )
  }

  const handleInfoSubmit = (e: FormEvent) => {
    e.preventDefault()
    setStep("payment")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Simulate payment processing
    setTimeout(() => {
      setStep("complete")
      clear()
      window.scrollTo({ top: 0, behavior: "smooth" })
      toast({
        title: "Order placed successfully!",
        description: "A confirmation email is on its way.",
      })
    }, 800)
  }

  if (step === "complete") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100"
        >
          <Check className="h-10 w-10 text-emerald-600" />
        </motion.div>
        <h1 className="mt-6 text-3xl font-bold">Order Confirmed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <div className="mt-6 rounded-xl border border-border bg-card p-6 text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Order Number</p>
              <p className="font-mono font-semibold">
                SW-{Math.random().toString(36).slice(2, 8).toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Estimated Delivery</p>
              <p className="font-semibold">3-5 business days</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Paid</p>
              <p className="font-semibold">{formatCurrency(total)}</p>
            </div>
          </div>
          <Separator className="my-4" />
          <p className="text-sm text-muted-foreground">
            A confirmation email with tracking details will be sent shortly.
            For questions, contact <a href="mailto:support@shopwave.example" className="text-primary hover:underline">support@shopwave.example</a>.
          </p>
        </div>
        <Button className="mt-6" onClick={() => navigate({ name: "home" })}>
          Back to Home
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Checkout</h1>

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-2 text-sm">
        <div className={`flex items-center gap-2 ${step === "info" ? "font-semibold" : "text-muted-foreground"}`}>
          <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${step === "info" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
            {step === "payment" || step === "complete" ? <Check className="h-3 w-3" /> : "1"}
          </span>
          Information
        </div>
        <div className="h-px w-8 bg-border" />
        <div className={`flex items-center gap-2 ${step === "payment" ? "font-semibold" : "text-muted-foreground"}`}>
          <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${step === "payment" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
            2
          </span>
          Payment
        </div>
        <div className="h-px w-8 bg-border" />
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="grid h-6 w-6 place-items-center rounded-full text-xs bg-muted">
            3
          </span>
          Complete
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {step === "info" && (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleInfoSubmit}
              className="space-y-6"
            >
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 text-lg font-semibold">Contact Information</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" required placeholder="Jane" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" required placeholder="Doe" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required placeholder="jane@example.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" required placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 text-lg font-semibold">Shipping Address</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Street address</Label>
                    <Input id="address" required placeholder="123 Market Street" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="address2">Apartment, suite, etc. (optional)</Label>
                    <Input id="address2" placeholder="Apt 4B" />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" required placeholder="San Francisco" />
                  </div>
                  <div>
                    <Label htmlFor="state">State / Province</Label>
                    <Input id="state" required placeholder="CA" />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP / Postal code</Label>
                    <Input id="zip" required placeholder="94103" />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" required placeholder="United States" defaultValue="United States" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 text-lg font-semibold">Shipping Method</h2>
                <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                  <label
                    htmlFor="ship-standard"
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${shippingMethod === "standard" ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"}`}
                  >
                    <RadioGroupItem id="ship-standard" value="standard" />
                    <div className="flex flex-1 items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Standard Shipping</p>
                          <p className="text-xs text-muted-foreground">3-5 business days</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium">
                        {subtotal >= 75 ? "Free" : formatCurrency(7.95)}
                      </span>
                    </div>
                  </label>
                  <label
                    htmlFor="ship-express"
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${shippingMethod === "express" ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"}`}
                  >
                    <RadioGroupItem id="ship-express" value="express" />
                    <div className="flex flex-1 items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Express Shipping</p>
                          <p className="text-xs text-muted-foreground">1-2 business days</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium">{formatCurrency(19.95)}</span>
                    </div>
                  </label>
                </RadioGroup>
              </div>

              <div className="flex justify-end">
                <Button type="submit" size="lg">
                  Continue to Payment
                </Button>
              </div>
            </motion.form>
          )}

          {step === "payment" && (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handlePaymentSubmit}
              className="space-y-6"
            >
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 text-lg font-semibold">Payment Method</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <label
                    htmlFor="pay-card"
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"}`}
                  >
                    <RadioGroupItem id="pay-card" value="card" />
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Credit / Debit Card</span>
                  </label>
                  <label
                    htmlFor="pay-paypal"
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${paymentMethod === "paypal" ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"}`}
                  >
                    <RadioGroupItem id="pay-paypal" value="paypal" />
                    <span className="text-sm font-medium">PayPal</span>
                  </label>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor="cardName">Name on card</Label>
                      <Input id="cardName" required placeholder="Jane Doe" />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="cardNumber">Card number</Label>
                      <Input
                        id="cardNumber"
                        required
                        placeholder="4242 4242 4242 4242"
                        inputMode="numeric"
                      />
                    </div>
                    <div>
                      <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                      <Input id="expiry" required placeholder="12/27" />
                    </div>
                    <div>
                      <Label htmlFor="cvc">CVC</Label>
                      <Input id="cvc" required placeholder="123" inputMode="numeric" />
                    </div>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <p className="mt-4 rounded-md bg-muted p-3 text-sm text-muted-foreground">
                    You'll be redirected to PayPal to complete your purchase securely.
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 rounded-md bg-muted/50 p-3 text-xs text-muted-foreground">
                <Lock className="h-4 w-4" />
                <span>
                  This is a demo store. Do not enter real payment information. Use card number
                  <span className="font-mono"> 4242 4242 4242 4242</span> with any future expiry and CVC.
                </span>
              </div>

              <div className="flex justify-between">
                <Button type="button" variant="ghost" onClick={() => setStep("info")}>
                  Back
                </Button>
                <Button type="submit" size="lg">
                  <Lock className="mr-2 h-4 w-4" />
                  Place Order · {formatCurrency(total)}
                </Button>
              </div>
            </motion.form>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize ?? ""}-${item.selectedColor ?? ""}`}
                  className="flex gap-3"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-xs font-medium leading-snug line-clamp-2">{item.product.name}</p>
                    <p className="mt-auto text-xs font-semibold">
                      {formatCurrency(item.product.price * item.quantity, item.product.currency)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium">{formatCurrency(tax)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Secure SSL encrypted checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-emerald-600" />
                <span>Free returns within 30 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
