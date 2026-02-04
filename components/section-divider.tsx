"use client"

import { useEffect, useRef, useState } from "react"

type DividerVariant = "sprinkles" | "frosting" | "crumbs"

interface SectionDividerProps {
  variant?: DividerVariant
  flip?: boolean
}

export function SectionDivider({ variant = "sprinkles", flip = false }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  if (variant === "sprinkles") {
    return (
      <div 
        ref={ref}
        className={`relative h-16 md:h-24 overflow-hidden ${flip ? "rotate-180" : ""}`}
      >
        <div className="absolute inset-0 flex items-center justify-center gap-2 md:gap-4">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 -translate-y-8"
              }`}
              style={{ 
                transitionDelay: `${i * 50}ms`,
              }}
            >
              <div
                className="w-1.5 md:w-2 h-4 md:h-6 rounded-full"
                style={{
                  backgroundColor: ["#F4A7B9", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6B6B", "#C4956A"][i % 6],
                  transform: `rotate(${(i * 37) % 180 - 90}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === "frosting") {
    return (
      <div 
        ref={ref}
        className={`relative h-8 md:h-12 overflow-hidden ${flip ? "rotate-180" : ""}`}
      >
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d={`M0,30 
                Q50,${isVisible ? 10 : 30} 100,30 
                T200,30 T300,30 T400,30 T500,30 
                T600,30 T700,30 T800,30 T900,30 
                T1000,30 T1100,30 T1200,30 
                V60 H0 Z`}
            fill="currentColor"
            className="text-secondary transition-all duration-1000"
          />
          <path
            d={`M0,35 
                Q75,${isVisible ? 55 : 35} 150,35 
                T300,35 T450,35 T600,35 
                T750,35 T900,35 T1050,35 T1200,35 
                V60 H0 Z`}
            fill="currentColor"
            className="text-peach/30 transition-all duration-1000 delay-200"
          />
        </svg>
      </div>
    )
  }

  if (variant === "crumbs") {
    return (
      <div 
        ref={ref}
        className={`relative h-12 md:h-16 overflow-hidden ${flip ? "rotate-180" : ""}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center gap-3 md:gap-6">
            {/* Left line */}
            <div 
              className={`h-px bg-border transition-all duration-700 ${
                isVisible ? "w-16 md:w-32 opacity-100" : "w-0 opacity-0"
              }`}
            />
            
            {/* Crumb dots */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`rounded-full bg-coral/60 transition-all duration-500 ${
                  isVisible 
                    ? "opacity-100 scale-100" 
                    : "opacity-0 scale-0"
                }`}
                style={{ 
                  width: `${6 + (i % 3) * 2}px`,
                  height: `${6 + (i % 3) * 2}px`,
                  transitionDelay: `${300 + i * 100}ms`,
                }}
              />
            ))}
            
            {/* Center icon */}
            <div 
              className={`transition-all duration-500 ${
                isVisible ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-180"
              }`}
              style={{ transitionDelay: "500ms" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" className="text-gold">
                <path
                  fill="currentColor"
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                />
              </svg>
            </div>
            
            {/* More crumb dots */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i + 5}
                className={`rounded-full bg-coral/60 transition-all duration-500 ${
                  isVisible 
                    ? "opacity-100 scale-100" 
                    : "opacity-0 scale-0"
                }`}
                style={{ 
                  width: `${6 + ((4 - i) % 3) * 2}px`,
                  height: `${6 + ((4 - i) % 3) * 2}px`,
                  transitionDelay: `${300 + (4 - i) * 100}ms`,
                }}
              />
            ))}
            
            {/* Right line */}
            <div 
              className={`h-px bg-border transition-all duration-700 ${
                isVisible ? "w-16 md:w-32 opacity-100" : "w-0 opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            />
          </div>
        </div>
      </div>
    )
  }

  return null
}
