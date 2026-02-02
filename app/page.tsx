"use client"

import React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef } from "react"
import { ArrowRight, Heart, Star, Cake } from "lucide-react"

const products = [
  {
    title: "Signature & Eggless Cakes",
    description: "Zizi's specialty cakes, fun and delicious! For birthdays and events.",
    image: "/images/cake-signature.jpg",
  },
  {
    title: "Custom Cakes",
    description: "Celebrate birthdays, graduations, gender reveals, baptisms, corporate events with our custom cakes.",
    image: "/images/cake-custom.jpg",
  },
  {
    title: "Wedding Cakes",
    description: "Say 'I do' in style with the best wedding cakes in Windsor!",
    image: "/images/cake-wedding.jpg",
  },
  {
    title: "Cupcakes",
    description: "Best cupcakes in Windsor Ontario!",
    image: "/images/cupcakes.jpg",
  },
  {
    title: "Cookies",
    description: "Most delicious cookies in Windsor Ontario!",
    image: "/images/cookies.jpg",
  },
]

const testimonials = [
  {
    name: "Sarah M.",
    text: "The wedding cake was absolutely stunning and tasted even better than it looked. Everyone asked where we got it!",
    rating: 5,
  },
  {
    name: "Michael P.",
    text: "Ordered a custom birthday cake for my daughter. The attention to detail was incredible. Will definitely order again!",
    rating: 5,
  },
  {
    name: "Emily K.",
    text: "The eggless options are amazing! Finally found a bakery that caters to dietary restrictions without compromising on taste.",
    rating: 5,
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

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <AnimatedSection>
                <p className="text-muted-foreground uppercase tracking-widest mb-4 text-sm">
                  Windsor&apos;s Finest Bakery
                </p>
              </AnimatedSection>
              <AnimatedSection className="delay-100">
                <h1 className="text-5xl md:text-7xl font-semibold leading-tight text-foreground mb-6 text-balance">
                  Handcrafted cakes made with love
                </h1>
              </AnimatedSection>
              <AnimatedSection className="delay-200">
                <p className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  From elegant wedding cakes to playful birthday creations, every cake tells a story. 
                  Let us sweeten your special moments.
                </p>
              </AnimatedSection>
              <AnimatedSection className="delay-300">
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button asChild size="lg" className="rounded-full px-8 text-lg">
                    <Link href="/menu">
                      View Our Menu
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-lg bg-transparent">
                    <Link href="/contact">Custom Order</Link>
                  </Button>
                </div>
              </AnimatedSection>
            </div>
            <AnimatedSection className="delay-200">
              <div className="relative">
                <div className="aspect-square rounded-full bg-secondary/50 absolute -inset-4 blur-3xl" />
                <Image
                  src="/images/image.png"
                  alt="Zizi The Bakester - Beautiful celebration cake"
                  width={600}
                  height={600}
                  className="relative z-10 mx-auto"
                  priority
                />
                {/* 100% Halal Badge */}
                <div className="absolute top-4 right-4 md:top-1 md:right-8 z-20 animate-in fade-in zoom-in duration-700 delay-500">
                  <div className="relative">
                    <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-foreground text-primary-foreground flex flex-col items-center justify-center shadow-lg rotate-12 hover:rotate-0 transition-transform duration-300">
                      <span className="text-xs md:text-sm font-medium tracking-wide">100%</span>
                      <span className="text-lg md:text-xl font-bold tracking-wider">HALAL</span>
                      <span className="text-[10px] md:text-xs tracking-wide">CERTIFIED</span>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-foreground/50 scale-90" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-8 bg-background rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Made With Love</h3>
                <p className="text-muted-foreground">Every cake is handcrafted with care and attention to detail</p>
              </div>
              <div className="flex flex-col items-center text-center p-8 bg-background rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Premium Quality</h3>
                <p className="text-muted-foreground">Using only the finest ingredients for exceptional taste</p>
              </div>
              <div className="flex flex-col items-center text-center p-8 bg-background rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                  <Cake className="h-8 w-8 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Custom Designs</h3>
                <p className="text-muted-foreground">Bring your vision to life with our custom cake services</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="text-muted-foreground uppercase tracking-widest mb-4 text-sm">Our Creations</p>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground text-balance">
                Discover our delicious treats
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, index) => (
              <AnimatedSection key={product.title} className={`delay-${(index + 1) * 100}`}>
                <Link href="/menu" className="group block">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary mb-4">
                    <div className="absolute inset-0 bg-foreground/5 group-hover:bg-foreground/0 transition-colors z-10" />
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-muted-foreground transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground">{product.description}</p>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center">
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-transparent">
              <Link href="/menu">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/50 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="text-muted-foreground uppercase tracking-widest mb-4 text-sm">Testimonials</p>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground text-balance">
                What our customers say
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} className={`delay-${(index + 1) * 100}`}>
                <div className="bg-background p-8 rounded-2xl shadow-sm">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-foreground text-foreground" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6 italic leading-relaxed">{`"${testimonial.text}"`}</p>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
              Ready to sweeten your celebration?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Whether it&apos;s a wedding, birthday, or just because - we&apos;re here to make your moments memorable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full px-8 text-lg">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-lg bg-transparent">
                <Link href="/menu">Browse Menu</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
