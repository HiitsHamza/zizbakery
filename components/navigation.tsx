"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/image.png"
              alt="Zizi The Bakester Logo"
              width={60}
              height={60}
              className="object-contain"
            />
            <div className="hidden sm:block">
              <span className="text-xl font-semibold tracking-wide text-foreground">ZIZI THE BAKESTER</span>
              <p className="text-sm italic text-muted-foreground">{"we're a cake away"}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-muted-foreground transition-colors font-medium">
              Home
            </Link>
            <Link href="/menu" className="text-foreground hover:text-muted-foreground transition-colors font-medium">
              Menu
            </Link>
            <Link href="/contact" className="text-foreground hover:text-muted-foreground transition-colors font-medium">
              Contact
            </Link>
            <Button asChild className="rounded-full px-6">
              <Link href="/contact">Order Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pt-6 pb-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <Link 
              href="/" 
              className="text-foreground hover:text-muted-foreground transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/menu" 
              className="text-foreground hover:text-muted-foreground transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Menu
            </Link>
            <Link 
              href="/contact" 
              className="text-foreground hover:text-muted-foreground transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="rounded-full w-fit">
              <Link href="/contact" onClick={() => setIsOpen(false)}>Order Now</Link>
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
