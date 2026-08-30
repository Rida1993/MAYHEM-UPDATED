"use client"

import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { Product } from "@/lib/db"
import { Check, ShoppingBag } from "lucide-react"

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState(false)

  const handleClick = () => {
    setLoading(true)
    addItem({
      productId: product.id,
      title: product.title,
      price: Number(product.price),
      thumbnail: product.thumbnail,
      handle: product.handle,
    }, 1)

    setLoading(false)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`mt-8 w-full md:w-auto px-8 py-3.5 rounded-full text-sm font-medium transition flex items-center justify-center gap-2 shadow-sm ${
        added
          ? "bg-emerald-600 text-white hover:bg-emerald-700"
          : "bg-neutral-900 text-white hover:bg-neutral-800"
      } disabled:opacity-50`}
    >
      {added ? (
        <>
          <Check size={16} />
          <span>Added to Cart</span>
        </>
      ) : (
        <>
          <ShoppingBag size={16} />
          <span>Add to Cart</span>
        </>
      )}
    </button>
  )
}
