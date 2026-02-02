"use client"

import React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Cake, ArrowRight } from "lucide-react"

const categories = [
  {
    id: "signature",
    title: "Signature & Eggless Cakes",
    description: "Zizi's specialty cakes, fun and delicious! Perfect for birthdays and events. We also offer eggless options for those with dietary restrictions.",
    items: [
      { name: "Classic Vanilla", description: "Light and fluffy vanilla sponge", price: "From $45" },
      { name: "Rich Chocolate", description: "Decadent chocolate layers", price: "From $50" },
      { name: "Red Velvet", description: "Classic southern favorite", price: "From $55" },
      { name: "Eggless Vanilla", description: "Egg-free without compromise", price: "From $50" },
      { name: "Eggless Chocolate", description: "Rich chocolate, egg-free", price: "From $55" },
    ],
    image: "/images/cake-signature.jpg",
  },
  {
    id: "custom",
    title: "Custom Cakes",
    description: "Celebrate birthdays, graduations, gender reveals, baptisms, and corporate events with Zizi the Bakester's custom cakes in Windsor.",
    items: [
      { name: "Birthday Cakes", description: "Personalized birthday designs", price: "From $65" },
      { name: "Graduation Cakes", description: "Celebrate achievements", price: "From $70" },
      { name: "Gender Reveal", description: "Pink or blue surprise inside", price: "From $75" },
      { name: "Corporate Events", description: "Branded company cakes", price: "Custom quote" },
      { name: "Theme Cakes", description: "Any theme you can imagine", price: "Custom quote" },
    ],
    image: "/images/cake-custom.jpg",
  },
  {
    id: "wedding",
    title: "Wedding Cakes",
    description: "Say 'I do' in style with the best wedding cakes in Windsor! From elegant tiered designs to romantic florals.",
    items: [
      { name: "Classic Tiered", description: "Elegant multi-tier design", price: "From $250" },
      { name: "Floral Cascade", description: "Fresh or sugar flowers", price: "From $300" },
      { name: "Modern Minimalist", description: "Clean, contemporary style", price: "From $275" },
      { name: "Rustic Naked Cake", description: "Unfrosted natural beauty", price: "From $225" },
      { name: "Custom Design", description: "Your dream cake realized", price: "Custom quote" },
    ],
    image: "/images/cake-wedding.jpg",
  },
  {
    id: "cupcakes",
    title: "Cupcakes",
    description: "Best cupcakes in Windsor Ontario! Perfect for parties, gifts, or just treating yourself.",
    items: [
      { name: "Classic Vanilla", description: "Buttercream frosted", price: "$3.50 each" },
      { name: "Chocolate Dream", description: "Rich chocolate ganache", price: "$3.50 each" },
      { name: "Red Velvet Mini", description: "Cream cheese frosting", price: "$4 each" },
      { name: "Assorted Box (6)", description: "Mix of favorites", price: "$20" },
      { name: "Assorted Box (12)", description: "Party size selection", price: "$38" },
    ],
    image: "/images/cupcakes.jpg",
  },
  {
    id: "cookies",
    title: "Cookies",
    description: "Most delicious cookies in Windsor Ontario! Decorated sugar cookies perfect for any occasion.",
    items: [
      { name: "Decorated Sugar", description: "Custom designs available", price: "$4 each" },
      { name: "Chocolate Chip", description: "Classic favorite", price: "$2.50 each" },
      { name: "Holiday Set", description: "Seasonal themed box", price: "$25" },
      { name: "Custom Cookie Box", description: "Your choice of designs", price: "From $30" },
      { name: "Wedding Favors", description: "Personalized for guests", price: "Custom quote" },
    ],
    image: "/images/cookies.jpg",
  },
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

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("signature")

  const scrollToCategory = (id: string) => {
    setActiveCategory(id)
    const element = document.getElementById(id)
    if (element) {
      const offset = 120
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" })
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-muted-foreground uppercase tracking-widest mb-4 text-sm">Our Menu</p>
            <h1 className="text-5xl md:text-7xl font-semibold text-foreground mb-6 text-balance">
              Delicious creations
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our full range of handcrafted cakes, cupcakes, and cookies. 
              Every item is made fresh to order with premium ingredients.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-[73px] z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? "bg-foreground text-background"
                    : "bg-secondary text-foreground hover:bg-accent"
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {categories.map((category, catIndex) => (
            <div
              key={category.id}
              id={category.id}
              className={`${catIndex > 0 ? "mt-24 pt-12 border-t border-border" : ""}`}
            >
              <AnimatedSection>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  {/* Category Info */}
                  <div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
                      {category.title}
                    </h2>
                    <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                      {category.description}
                    </p>

                    {/* Items List */}
                    <div className="space-y-4">
                      {category.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex justify-between items-start p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          <div>
                            <h4 className="font-medium text-foreground">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <span className="text-foreground font-medium whitespace-nowrap ml-4">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button asChild className="mt-8 rounded-full" size="lg">
                      <Link href="/contact">
                        Order {category.title}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Image Display */}
                  <div className="lg:sticky lg:top-40">
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
                      <Image
                        src={category.image || "/placeholder.svg"}
                        alt={category.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
              Have something special in mind?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              We love creating custom designs! Contact us to discuss your vision and 
              we&apos;ll bring it to life.
            </p>
            <Button asChild size="lg" className="rounded-full px-8 text-lg">
              <Link href="/contact">
                Request Custom Order
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
