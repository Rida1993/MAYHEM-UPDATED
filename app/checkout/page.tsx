"use client"

import { deliveryFee, deliveryLabel, paymentTerms } from "@/lib/payment"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { createOrder } from "@/lib/actions/orders"
import Link from "next/link"
import Image from "next/image"
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2 } from "lucide-react"

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart()
  const orderTotal = totalAmount + deliveryFee
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "Karachi",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) {
      setErrorMessage("Your cart is empty. Please add items before checking out.")
      return
    }

    setLoading(true)
    setErrorMessage(null)

    try {
      const res = await createOrder({
        customer_name: form.name,
        customer_email: form.email.trim(),
        customer_phone: form.phone,
        customer_address: form.address,
        customer_city: form.city,
        items: items.map((i) => ({
          productId: i.productId,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
          thumbnail: i.thumbnail,
        })),
      })

      if (res.success && res.orderNumber) {
        clearCart()
        router.push(`/checkout/success?order=${res.orderNumber}`)
      } else {
        setErrorMessage(res.error || "Failed to place order. Please try again.")
      }
    } catch (err: any) {
      console.error(err)
      setErrorMessage(err.message || "An unexpected error occurred.")
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="max-w-xl mx-auto px-6 py-28 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Your Cart is Empty</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Add items to your cart before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition"
        >
          <ArrowLeft size={16} /> Return to Shop
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition mb-8"
      >
        <ArrowLeft size={16} /> Return to Cart
      </Link>

      <div className="grid md:grid-cols-12 gap-12 items-start">
        {/* Checkout Form */}
        <div className="md:col-span-7">
          <div className="mb-6">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white">Checkout</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Enter your delivery details.
            </p>
          </div>

          {errorMessage && (
            <div className="p-4 mb-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Ali Khan"
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 text-sm text-neutral-900 placeholder:text-neutral-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">
                Phone Number (WhatsApp / Calling)
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 0300 1234567"
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 text-sm text-neutral-900 placeholder:text-neutral-400"
              />
            </div>

            <div>
              <label htmlFor="checkout-email" className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Email for order confirmation
              </label>
              <input id="checkout-email" required name="email" type="email" autoComplete="email"
                maxLength={254} value={form.email} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-neutral-900" />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">
                City
              </label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="e.g. Lahore, Karachi, Islamabad"
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 text-sm text-neutral-900 placeholder:text-neutral-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">
                Complete Delivery Address
              </label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House / Apartment #, Street, Sector / Area"
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 text-sm text-neutral-900 placeholder:text-neutral-400"
              />
            </div>

            {/* Payment Method Badge */}
            <div className="p-4 rounded-2xl border-2 border-neutral-900 bg-neutral-50 flex items-center justify-between mt-6">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 shrink-0 rounded-full bg-neutral-900 flex items-center justify-center text-white">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Bank transfer</p>
                  <p className="text-sm leading-5 text-neutral-600">{paymentTerms}</p>
                </div>
              </div>
              <span className="text-xs font-bold bg-neutral-900 text-white px-2.5 py-1 rounded-full">
                50/50
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-4 bg-neutral-900 text-white rounded-full text-base font-semibold hover:bg-neutral-800 transition disabled:opacity-50 shadow-md flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Placing Your Order...</span>
              ) : (
                <span>Confirm Order — Rs. {orderTotal.toLocaleString()}</span>
              )}
            </button>
          </form>
        </div>

        {/* Order Items Preview */}
        <div className="md:col-span-5 bg-neutral-50 border border-neutral-200 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-semibold text-neutral-900 mb-4">Order Items</h2>
          <div className="divide-y divide-neutral-200/80 max-h-72 overflow-y-auto pr-2 space-y-3">
            {items.map((item) => (
              <div key={item.productId} className="pt-3 first:pt-0 flex items-center gap-3">
                <div className="w-14 h-14 bg-white rounded-xl overflow-hidden relative shrink-0 border border-neutral-200">
                  <Image
                    src={item.thumbnail || "/placeholder.png"}
                    alt={item.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-neutral-900 truncate">{item.title}</p>
                  <p className="text-xs text-neutral-500">Qty: {item.quantity}</p>
                </div>
                <div className="text-xs font-semibold text-neutral-900 shrink-0">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200 space-y-2 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>Rs. {totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Delivery (Pakistan)</span>
              <span className="text-neutral-900 font-medium">{deliveryLabel}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-neutral-900 pt-2 border-t border-neutral-200">
              <span>Total Payable</span>
              <span>Rs. {orderTotal.toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center gap-2 text-xs text-neutral-500">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span>Guaranteed genuine products · No hidden fees</span>
          </div>
        </div>
      </div>
    </main>
  )
}
