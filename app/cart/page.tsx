"use client"

import { deliveryFee, deliveryLabel, paymentTerms } from "@/lib/payment"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"
import Image from "next/image"
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react"

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalAmount, itemCount } = useCart()
  const orderTotal = totalAmount + deliveryFee

  if (items.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-28 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-400 mb-4">
          <ShoppingBag size={28} />
        </div>
        <h1 className="text-2xl font-semibold text-neutral-900">Your cart is empty</h1>
        <p className="mt-2 text-sm text-neutral-500 max-w-sm mx-auto">
          Explore our collection and add items to your cart.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition shadow-sm"
        >
          Start Shopping <ArrowRight size={16} />
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-neutral-200">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Shopping Cart</h1>
        <span className="text-sm text-neutral-500 font-medium">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center gap-4 sm:gap-6 p-4 rounded-2xl border border-neutral-200/80 bg-white shadow-sm"
            >
              {/* Thumbnail */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-neutral-100 rounded-xl overflow-hidden relative shrink-0">
                <Image
                  src={item.thumbnail || "/placeholder.png"}
                  alt={item.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <Link
                  href={item.handle ? `/product/${item.handle}` : "/"}
                  className="text-base font-semibold text-neutral-900 hover:text-neutral-600 transition truncate block"
                >
                  {item.title}
                </Link>
                <p className="text-sm text-neutral-500 mt-1">
                  Rs. {item.price.toLocaleString()} each
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="inline-flex items-center border border-neutral-200 rounded-lg overflow-hidden bg-neutral-50">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="p-1.5 hover:bg-neutral-200 text-neutral-600 transition"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 text-xs font-semibold text-neutral-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="p-1.5 hover:bg-neutral-200 text-neutral-600 transition"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-neutral-400 hover:text-red-600 p-1.5 transition"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Line Total */}
              <div className="text-right shrink-0">
                <span className="font-semibold text-neutral-900 text-base">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Box */}
        <div className="p-6 rounded-3xl bg-neutral-50 border border-neutral-200 shadow-sm sticky top-24">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Order Summary</h2>

          <div className="space-y-3 text-sm border-b border-neutral-200 pb-4">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>Rs. {totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Delivery (Pakistan)</span>
              <span className="text-neutral-900 font-medium">{deliveryLabel}</span>
            </div>
            <div className="flex justify-between gap-2 text-neutral-600">
              <span>Estimated shipping time</span>
              <span className="font-medium text-neutral-900">20–25 days</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Payment Method</span>
              <span className="font-medium text-neutral-800">Bank transfer</span>
            </div>
            <p className="text-sm leading-5 text-neutral-600">{paymentTerms}</p>
          </div>

          <div className="flex justify-between items-baseline mt-4 text-lg font-bold text-neutral-900">
            <span>Total</span>
            <span>Rs. {orderTotal.toLocaleString()}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 w-full py-3.5 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition flex items-center justify-center gap-2 shadow-sm"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  )
}
