"use client"

import { deliveryNote, paymentTerms } from "@/lib/payment"
import { useState } from "react"
import { Product } from "@/lib/db"
import StickyShowcaseNav from "./StickyShowcaseNav"
import HeroVideoShowcase from "./HeroVideoShowcase"
import ModelViewer3D from "./ModelViewer3D"
import ScrollFeatureStory from "./ScrollFeatureStory"
import VideoSpotlight from "./VideoSpotlight"
import TechSpecsAccordion from "./TechSpecsAccordion"
import FloatingBuyBar from "./FloatingBuyBar"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { ShieldCheck, Truck, RotateCcw, Award } from "lucide-react"

export default function ProductShowcasePage({ product }: { product: Product }) {
  const [selectedColorName, setSelectedColorName] = useState(
    product.colors?.[0]?.name || "Light Pink"
  )
  const [selectedColorHex, setSelectedColorHex] = useState(
    product.colors?.[0]?.hex || "#E8B4B8"
  )

  const router = useRouter()
  const { addItem } = useCart()

  const handleColorChange = (name: string, hex: string) => {
    setSelectedColorName(name)
    setSelectedColorHex(hex)
  }

  const handleQuickOrder = () => {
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

  const colors = product.colors || [
    { name: "Light Pink", hex: "#E8B4B8" },
    { name: "Awesome Navy", hex: "#1E293B" },
    { name: "Awesome Iceblue", hex: "#93C5FD" },
    { name: "Phantom Black", hex: "#18181B" },
  ]

  return (
    <div className="min-h-screen bg-white text-neutral-900 pb-28">
      {/* Sticky Subnav on scroll */}
      <StickyShowcaseNav product={product} onOrderClick={handleQuickOrder} />

      {/* 1. Cinematic Hero Video */}
      <HeroVideoShowcase product={product} onOrderClick={handleQuickOrder} />

      {/* 2. Interactive 3D Model Experience Section */}
      <section id="3d-experience" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-600 bg-pink-50 border border-pink-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Real-Time 3D Viewport
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Inspect every angle in 3D.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-500">
            Rotate 360°, zoom into the triple camera island, and test finishes in real-time.
          </p>
        </div>

        <ModelViewer3D
          modelUrl={product.model3d_url || "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/WoKong%20.gltf"}
          selectedColorHex={selectedColorHex}
          selectedColorName={selectedColorName}
          onColorSelect={handleColorChange}
          colors={colors}
        />
      </section>

      {/* 3. Scroll-Driven Feature Storytelling */}
      <ScrollFeatureStory />

      {/* 4. Cinematic Video Spotlight */}
      <VideoSpotlight
        videoUrl={product.video_url}
        title="Cinematic 4K UHD Video Recording"
        subtitle="With Optical Image Stabilization & Super Steady Mode"
      />

      {/* 5. Technical Specifications */}
      <TechSpecsAccordion specs={product.specs} />

      {/* Trust & Guarantee Banner */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="p-8 rounded-3xl bg-neutral-50 border border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mb-3">
              <Truck size={22} />
            </div>
            <h4 className="text-sm font-bold text-neutral-900">{deliveryNote}</h4>
            <p className="text-xs text-neutral-500 mt-1">Estimated shipping time: 20–25 days</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mb-3">
              <ShieldCheck size={22} />
            </div>
            <h4 className="text-sm font-bold text-neutral-900">Bank transfer</h4>
            <p className="text-xs text-neutral-500 mt-1">{paymentTerms}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center mb-3">
              <Award size={22} />
            </div>
            <h4 className="text-sm font-bold text-neutral-900">Official Warranty</h4>
            <p className="text-xs text-neutral-500 mt-1">1-Year Official Brand Warranty</p>
          </div>
        </div>
      </section>

      {/* 6. Floating Bottom Buy Bar (Checkout) */}
      <FloatingBuyBar
        product={product}
        selectedColorName={selectedColorName}
        onColorChange={handleColorChange}
        colors={colors}
      />
    </div>
  )
}
