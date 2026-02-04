"use client"

import { useEffect, useState } from "react"

export function CookieProgress() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(scrollTop / docHeight, 1)
      setScrollProgress(progress)
      setIsVisible(scrollTop > 100)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Calculate how many bites (0-10 bites based on scroll, cookie fully gone at 10)
  const bites = Math.floor(scrollProgress * 10)
  
  // Cookie is completely eaten at the end
  const isFullyEaten = bites >= 10

  return (
    <div
      className={`fixed right-6 top-1/2 -translate-y-1/2 z-40 transition-all duration-500 ${
        isVisible && !isFullyEaten ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
      }`}
    >
      <div className="relative">
        {/* Cookie SVG with sequential bite marks */}
        <svg
          width="56"
          height="56"
          viewBox="0 0 100 100"
          className="drop-shadow-lg transition-transform duration-300 hover:scale-110"
        >
          <defs>
            {/* Cookie base gradient */}
            <radialGradient id="cookieGradient" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#E8C77B" />
              <stop offset="100%" stopColor="#C4956A" />
            </radialGradient>
            
            {/* Bite masks - sequential bites from top-right eating inward */}
            <mask id="cookieMask">
              <circle cx="50" cy="50" r="45" fill="white" />
              {/* Bite 1 - top right corner */}
              {bites >= 1 && <circle cx="80" cy="15" r="25" fill="black" />}
              {/* Bite 2 - continues along top */}
              {bites >= 2 && <circle cx="50" cy="5" r="25" fill="black" />}
              {/* Bite 3 - top left area */}
              {bites >= 3 && <circle cx="15" cy="15" r="28" fill="black" />}
              {/* Bite 4 - right side */}
              {bites >= 4 && <circle cx="85" cy="50" r="28" fill="black" />}
              {/* Bite 5 - upper middle */}
              {bites >= 5 && <circle cx="50" cy="30" r="30" fill="black" />}
              {/* Bite 6 - left side */}
              {bites >= 6 && <circle cx="10" cy="55" r="30" fill="black" />}
              {/* Bite 7 - center right */}
              {bites >= 7 && <circle cx="60" cy="55" r="32" fill="black" />}
              {/* Bite 8 - bottom right */}
              {bites >= 8 && <circle cx="75" cy="80" r="32" fill="black" />}
              {/* Bite 9 - bottom center and left */}
              {bites >= 9 && <circle cx="35" cy="75" r="35" fill="black" />}
              {/* Bite 10 - everything gone */}
              {bites >= 10 && <circle cx="50" cy="50" r="50" fill="black" />}
            </mask>
          </defs>

          {/* Cookie body */}
          <g mask="url(#cookieMask)">
            <circle cx="50" cy="50" r="45" fill="url(#cookieGradient)" />
            
            {/* Cookie texture - subtle darker spots */}
            <circle cx="30" cy="35" r="8" fill="#B8845A" opacity="0.3" />
            <circle cx="65" cy="30" r="6" fill="#B8845A" opacity="0.3" />
            <circle cx="55" cy="65" r="7" fill="#B8845A" opacity="0.3" />
            <circle cx="25" cy="60" r="5" fill="#B8845A" opacity="0.3" />
            
            {/* Chocolate chips */}
            <ellipse cx="32" cy="32" rx="6" ry="5" fill="#3E2723" transform="rotate(-15 32 32)" />
            <ellipse cx="58" cy="28" rx="5" ry="4" fill="#4E342E" transform="rotate(20 58 28)" />
            <ellipse cx="70" cy="50" rx="6" ry="5" fill="#3E2723" transform="rotate(-10 70 50)" />
            <ellipse cx="45" cy="55" rx="5" ry="4" fill="#4E342E" transform="rotate(25 45 55)" />
            <ellipse cx="28" cy="58" rx="5" ry="4" fill="#3E2723" transform="rotate(-5 28 58)" />
            <ellipse cx="55" cy="72" rx="6" ry="5" fill="#4E342E" transform="rotate(15 55 72)" />
            <ellipse cx="35" cy="75" rx="4" ry="3" fill="#3E2723" transform="rotate(-20 35 75)" />
            
            {/* Highlights */}
            <circle cx="35" cy="25" r="12" fill="white" opacity="0.15" />
          </g>
        </svg>

        
      </div>
    </div>
  )
}
