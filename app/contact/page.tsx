"use client"

import React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Send, MapPin, Mail, Clock, CheckCircle, Sparkles } from "lucide-react"
import { FloatingCTA } from "@/components/floating-cta"

const eventTypes = [
  "Birthday",
  "Wedding",
  "Graduation",
  "Gender Reveal",
  "Baptism",
  "Corporate Event",
  "Baby Shower",
  "Anniversary",
  "Other",
]

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "slide-in-from-bottom-8")
            entry.target.classList.remove("opacity-0", "translate-y-8")
          }
        })
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`opacity-0 translate-y-8 duration-700 ${className}`}>
      {children}
    </div>
  )
}

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after showing success
    setTimeout(() => {
      setFormState({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        eventDate: "",
        guestCount: "",
        message: "",
      })
      setIsSubmitted(false)
    }, 5000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <FloatingCTA />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <p className="inline-flex items-center gap-2 text-coral uppercase tracking-widest mb-4 text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              Get In Touch
              <Sparkles className="h-4 w-4" />
            </p>
            <h1 className="text-5xl md:text-7xl font-semibold text-foreground mb-6 text-balance">
              {"Let's create something sweet"}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Have a custom cake in mind? Fill out the form below and we&apos;ll get back to you 
              within 24 hours to discuss your vision.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <AnimatedSection>
              <div className="bg-card p-8 md:p-10 rounded-3xl shadow-sm border border-border">
                <h2 className="text-2xl font-semibold text-foreground mb-6">Custom Order Request</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-peach rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-coral" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">Thank you!</h3>
                    <p className="text-muted-foreground">
                      We&apos;ve received your request and will be in touch within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>
                    </div>

                    {/* Phone & Event Type Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formState.phone}
                          onChange={handleChange}
                          placeholder="(519) 000-0000"
                          className="h-12 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="eventType">Event Type *</Label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={formState.eventType}
                          onChange={handleChange}
                          required
                          className="h-12 w-full rounded-xl border border-input bg-transparent px-3 text-base focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none"
                        >
                          <option value="" disabled>Select event type</option>
                          {eventTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Date & Guest Count Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="eventDate">Event Date *</Label>
                        <Input
                          id="eventDate"
                          name="eventDate"
                          type="date"
                          value={formState.eventDate}
                          onChange={handleChange}
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guestCount">Estimated Guest Count</Label>
                        <Input
                          id="guestCount"
                          name="guestCount"
                          type="number"
                          value={formState.guestCount}
                          onChange={handleChange}
                          placeholder="e.g. 50"
                          min="1"
                          className="h-12 rounded-xl"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Tell us about your vision *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Describe your dream cake - theme, colors, flavors, any special details..."
                        required
                        className="min-h-32 rounded-xl resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full text-lg h-14 bg-coral hover:bg-coral/90 text-white"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Request
                          <Send className="h-5 w-5" />
                        </span>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection className="delay-100">
              <div className="lg:sticky lg:top-32">
                {/* Logo */}
                <div className="flex justify-center lg:justify-start mb-8">
                  <Image
                    src="/images/image.png"
                    alt="Zizi The Bakester Logo"
                    width={200}
                    height={200}
                    className="object-contain"
                  />
                </div>

                <h2 className="text-3xl font-semibold text-foreground mb-8 text-center lg:text-left">
                  We&apos;re here to help
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 bg-secondary/50 rounded-2xl">
                    <div className="w-12 h-12 bg-coral/20 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-coral" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Location</h3>
                      <p className="text-muted-foreground">Windsor, Ontario, Canada</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-secondary/50 rounded-2xl">
                    <div className="w-12 h-12 bg-gold/30 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a 
                        href="mailto:hello@zizithebakester.com" 
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        hello@zizithebakester.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-secondary/50 rounded-2xl">
                    <div className="w-12 h-12 bg-peach rounded-full flex items-center justify-center shrink-0">
                      <Clock className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Response Time</h3>
                      <p className="text-muted-foreground">We respond within 24 hours</p>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-8 p-6 bg-accent/50 rounded-2xl">
                  <h3 className="font-semibold text-foreground mb-3">Order Guidelines</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>Please order at least 1 week in advance</li>
                    <li>Wedding cakes require 2-4 weeks notice</li>
                    <li>A 50% deposit is required to confirm orders</li>
                    <li>Rush orders may be available - just ask!</li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
