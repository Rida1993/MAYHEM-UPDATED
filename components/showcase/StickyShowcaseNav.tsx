"use client"

import { useState, useEffect } from "react"
import { ShoppingBag } from "lucide-react"
import { Product } from "@/lib/db"

export default function StickyShowcaseNav({
  product,
  onOrderClick,
}: {
  product: Product
  onOrderClick: () => void
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("overview")

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY > 450)

      const sections = ["3d-experience", "camera", "display", "performance", "specs"]
      for (const s of sections) {
        const el = document.getElementById(s)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(s)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-200 transition-all duration-300 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Title and Price */}
        <div className="flex items-center gap-4">
          <span className="font-bold text-neutral-900 text-sm md:text-base">{product.title}</span>
          <span className="hidden sm:inline-block text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            Cash on Delivery
          </span>
          <span className="font-semibold text-neutral-800 text-sm">
            Rs. {Number(product.price).toLocaleString()}
          </span>
        </div>

        {/* Anchor Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 text-xs font-medium text-neutral-500">
          <a
            href="#3d-experience"
            className={`hover:text-neutral-900 transition ${
              activeSection === "3d-experience" ? "text-neutral-900 font-bold" : ""
            }`}
          >
            3D View
          </a>
          <a
            href="#camera"
            className={`hover:text-neutral-900 transition ${
              activeSection === "camera" ? "text-neutral-900 font-bold" : ""
            }`}
          >
            Camera
          </a>
          <a
            href="#display"
            className={`hover:text-neutral-900 transition ${
              activeSection === "display" ? "text-neutral-900 font-bold" : ""
            }`}
          >
            Display
          </a>
          <a
            href="#performance"
            className={`hover:text-neutral-900 transition ${
              activeSection === "performance" ? "text-neutral-900 font-bold" : ""
            }`}
          >
            Performance
          </a>
          <a
            href="#specs"
            className={`hover:text-neutral-900 transition ${
              activeSection === "specs" ? "text-neutral-900 font-bold" : ""
            }`}
          >
            Specs
          </a>
        </div>

        {/* CTA Button */}
        <div>
          <button
            onClick={onOrderClick}
            className="px-5 py-2 bg-neutral-900 text-white rounded-full text-xs font-semibold hover:bg-neutral-800 transition flex items-center gap-1.5 shadow-sm"
          >
            <ShoppingBag size={14} />
            <span>Order (COD)</span>
          </button>
        </div>
      </div>
    </div>
  )
}
