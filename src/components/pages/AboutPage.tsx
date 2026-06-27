"use client"

import { useRouterStore } from "@/store/router-store"
import { Button } from "@/components/ui/button"
import { Award, Globe, Heart, Users, Leaf, Target } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Quality First",
    description:
      "Every product in our catalog is vetted for quality and craftsmanship. We partner only with brands that meet our standards for materials, design, and durability.",
  },
  {
    icon: Heart,
    title: "Customer Obsessed",
    description:
      "From product discovery to post-purchase support, we obsess over every touchpoint. Our team is available 24/7 to help with any question, large or small.",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description:
      "We're committed to reducing environmental impact through recyclable packaging, carbon-neutral shipping, and partnerships with eco-conscious brands.",
  },
  {
    icon: Globe,
    title: "Globally Minded",
    description:
      "We ship to 40+ countries and curate products from independent makers around the world, supporting small businesses wherever we operate.",
  },
]

const stats = [
  { value: "150K+", label: "Happy customers" },
  { value: "40+", label: "Countries served" },
  { value: "4.7★", label: "Average rating" },
  { value: "24/7", label: "Customer support" },
]

export function AboutPage() {
  const navigate = useRouterStore((s) => s.navigate)
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-muted/40 to-background">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Target className="h-3 w-3" />
            Our Story
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            We're on a mission to make online shopping delightful.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            ShopWave was founded in 2021 with a simple belief: e-commerce should be
            effortless, transparent, and joyful. We curate products from trusted brands
            and pair them with a checkout experience that respects your time and money.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={() => navigate({ name: "catalog" })}>
              Explore Products
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ name: "contact" })}>
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">What we stand for</h2>
          <p className="mt-2 text-muted-foreground">
            Four principles that shape every decision we make.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-primary">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-background p-8 shadow-sm sm:p-12">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">A small team with big ambitions</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We're a remote-first team of 28 people across 9 countries, united by a
                  love of well-designed products and a desire to make shopping better for
                  everyone. From our warehouse in San Francisco to our engineers in
                  Lisbon, every team member obsesses over the customer experience.
                </p>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We're hiring across engineering, design, operations, and customer
                  support. If our mission resonates with you, we'd love to hear from you.
                </p>
                <Button className="mt-5" variant="outline" onClick={() => navigate({ name: "contact" })}>
                  View Open Roles
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
