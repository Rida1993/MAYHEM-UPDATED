"use client"

import Link from "next/link"
import BrandLogo from "./BrandLogo"
import { ShoppingBag, Sparkles } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export default function Navbar({ signedIn = false }: { signedIn?: boolean }) {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-white/10 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
        {/* Brand */}
        <Link href="/" className="w-[min(48vw,14rem)] transition hover:brightness-125" aria-label="Mayhem Labo home">
          <BrandLogo />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold uppercase tracking-wider text-neutral-300">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/#products" className="hover:text-white transition">
            3D Collectibles
          </Link>
          <Link href="/gallery" className="hover:text-red-400 transition">Gallery</Link>
          <a href="/custom-order" className="hover:text-red-400 transition flex items-center gap-1">
            <Sparkles size={12} className="text-red-400" /> Custom Prints
          </a>
          <Link href="/contact" className="hover:text-red-400 transition">
            Contact
          </Link>
        </nav>

        {/* Cart */}
        <div className="flex shrink-0 items-center gap-2 text-sm">
          <Link href={signedIn ? "/account" : "/login"}>{signedIn ? "Account" : "Log in"}</Link>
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
      <nav className="flex justify-center gap-3 sm:gap-5 pb-3 text-xs lg:hidden">
        <Link href="/#products">Collectibles</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/custom-order" className="text-red-400">Custom prints</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  )
}
