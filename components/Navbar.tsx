"use client"

import Link from "next/link"
import { ShoppingBag, Sparkles } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export default function Navbar() {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-white/10 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Brand */}
        <Link href="/" className="flex flex-col group">
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-xl font-extrabold tracking-widest text-white uppercase group-hover:text-red-500 transition-colors">
              MAYHEM LABO
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">
              3D LAB
            </span>
          </div>
          <span className="text-[10px] text-neutral-400 font-medium tracking-wide">
            Where Ideas Take Shape
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-neutral-300">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/#products" className="hover:text-white transition">
            3D Collectibles
          </Link>
          <a href="#products" className="hover:text-red-400 transition flex items-center gap-1">
            <Sparkles size={12} className="text-red-400" /> Custom Prints
          </a>
          <Link href="/contact" className="hover:text-red-400 transition">
            Contact
          </Link>
        </nav>

        {/* Cart */}
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative p-2.5 text-neutral-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition"
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg shadow-red-600/50">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
