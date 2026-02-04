"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X } from "lucide-react"
import Link from "next/link"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded panel */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 mb-2 w-72 bg-card rounded-2xl shadow-xl border border-border p-4 animate-in slide-in-from-bottom-4 fade-in duration-300">
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <h3 className="font-semibold text-foreground mb-2">Ready to order?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Get in touch for custom orders, pricing, or any questions!
          </p>
          <div className="space-y-2">
            <Link
              href="/contact"
              className="flex items-center gap-2 w-full px-4 py-2.5 bg-foreground text-background rounded-full text-sm font-medium hover:opacity-90 transition-opacity justify-center"
            >
              <MessageCircle className="h-4 w-4" />
              Send Inquiry
            </Link>
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 w-full px-4 py-2.5 bg-secondary text-foreground rounded-full text-sm font-medium hover:bg-accent transition-colors justify-center"
            >
              Call Us Now
            </a>
          </div>
        </div>
      )}

      {/* Main floating button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`group flex items-center gap-2 px-5 py-3.5 rounded-full shadow-lg transition-all duration-300 ${
          isExpanded 
            ? "bg-muted text-foreground" 
            : "bg-coral text-white hover:shadow-xl hover:scale-105"
        }`}
      >
        {isExpanded ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <MessageCircle className="h-5 w-5" />
            <span className="font-medium text-sm">Order Now</span>
          </>
        )}
      </button>

      {/* Pulse animation for attention - slower interval */}
      {!isExpanded && (
        <span 
          className="absolute inset-0 rounded-full bg-coral opacity-30" 
          style={{
            animation: "ping 4s cubic-bezier(0, 0, 0.2, 1) infinite"
          }}
        />
      )}
    </div>
  )
}
