"use client"

import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { Product } from "@/lib/db"
import { ShoppingBag, Check, ShieldCheck, Truck, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

export default function FloatingBuyBar({
  product,
  selectedColorName,
  onColorChange,
  colors = [
    { name: "Light Pink", hex: "#E8B4B8" },
    { name: "Awesome Navy", hex: "#1E293B" },
    { name: "Awesome Iceblue", hex: "#93C5FD" },
    { name: "Phantom Black", hex: "#18181B" },
  ],
}: {
  product: Product
  selectedColorName: string
  onColorChange: (colorName: string, hex: string) => void
  colors?: { name: string; hex: string }[]
}) {
  const { addItem } = useCart()
  const router = useRouter()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(
      {
        productId: `${product.id}-${selectedColorName.replace(/\s+/g, "-").toLowerCase()}`,
        title: `${product.title} (${selectedColorName})`,
        price: Number(product.price),
        thumbnail: product.thumbnail,
        handle: product.handle,
      },
      1
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addItem(
      {
        productId: `${product.id}-${selectedColorName.replace(/\s+/g, "-").toLowerCase()}`,
        title: `${product.title} (${selectedColorName})`,
        price: Number(product.price),
        thumbnail: product.thumbnail,
        handle: product.handle,
      },
      1
    )
    router.push("/checkout")
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-neutral-200 p-4 sm:p-5 shadow-2xl">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Info & Color Selection */}
        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-start">
          <div>
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
              {selectedColorName} · 256GB
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-bold text-neutral-900">
                Rs. {Number(product.price).toLocaleString()}
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                COD Available
              </span>
            </div>
          </div>

          {/* Swatches */}
          <div className="flex items-center gap-2">
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => onColorChange(c.name, c.hex)}
                className={`w-6 h-6 rounded-full border-2 transition ${
                  selectedColorName === c.name
                    ? "scale-125 border-neutral-900 shadow-md"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleAddToCart}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition border flex items-center justify-center gap-1.5 shadow-sm ${
              added
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white text-neutral-900 border-neutral-300 hover:bg-neutral-100"
            }`}
          >
            {added ? (
              <>
                <Check size={16} /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={16} /> Add to Cart
              </>
            )}
          </button>

          <button
            onClick={handleBuyNow}
            className="flex-1 sm:flex-none px-8 py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full text-xs sm:text-sm font-semibold transition shadow-md flex items-center justify-center gap-2"
          >
            <span>Order (Cash on Delivery)</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
