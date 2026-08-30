"use client"

import { useState, useEffect } from "react"
import KratosScrollCanvas from "./KratosScrollCanvas"
import ScrollStoryOverlay from "./ScrollStoryOverlay"
import ProductGrid from "@/components/ProductGrid"
import { Product } from "@/lib/db"

export default function PeachwebLandingExperience({ products }: { products: Product[] }) {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight))
        setScrollProgress(progress)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative bg-black min-h-screen text-white overflow-hidden selection:bg-amber-500 selection:text-black">
      {/* 1. Background 3D Kratos Model-Making Canvas (Scrubbed on Scroll) */}
      <KratosScrollCanvas scrollProgress={scrollProgress} />

      {/* 2. Peachweb.io-style Storytelling Overlay */}
      <ScrollStoryOverlay scrollProgress={scrollProgress} />

      {/* 3. Existing Store Products Section (Intact & Fully Functional) */}
      <div className="relative z-20 bg-gradient-to-b from-transparent via-black/85 to-black pt-16 pb-28 border-t border-white/10">
        <ProductGrid products={products} />
      </div>
    </div>
  )
}
