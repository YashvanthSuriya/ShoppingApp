"use client"

import { FormEvent } from "react"
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@shopwave.example",
    description: "Replies within 24 hours",
    href: "mailto:hello@shopwave.example",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (415) 555-0100",
    description: "Mon-Fri, 9 AM - 6 PM PT",
    href: "tel:+14155550100",
  },
  {
    icon: MapPin,
    title: "Visit",
    value: "123 Market Street",
    description: "San Francisco, CA 94103",
    href: "#",
  },
]

export function ContactPage() {
  const { toast } = useToast()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    })
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <MessageCircle className="h-3 w-3" />
          We're here to help
        </div>
        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Contact Us</h1>
        <p className="mt-3 text-muted-foreground">
          Have a question, feedback, or just want to say hello? We'd love to hear from you.
          Pick your preferred channel below or drop us a message.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {/* Contact methods */}
        <div className="space-y-4">
          {contactMethods.map((m) => (
            <a
              key={m.title}
              href={m.href}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <m.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {m.title}
                </p>
                <p className="mt-0.5 text-sm font-semibold">{m.value}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{m.description}</p>
              </div>
            </a>
          ))}

          <div className="rounded-xl border border-border bg-muted/30 p-5">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <p className="text-sm font-semibold">Support Hours</p>
            </div>
            <div className="mt-2 space-y-1 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9 AM - 6 PM PT</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>10 AM - 4 PM PT</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-card p-6 sm:p-8"
          >
            <h2 className="text-lg font-semibold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill out the form and we'll get back to you within 24 hours.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" required placeholder="How can we help?" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell us more..."
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button type="submit" size="lg">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
