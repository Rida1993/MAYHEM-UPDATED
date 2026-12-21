"use client"

import { useCallback, useEffect, useState } from "react"
import dynamic from "next/dynamic"
import ScrollVideoScroller from "./ScrollVideoScroller"
import StorePanel from "./StorePanel"
import ScrollStoryOverlay from "./ScrollStoryOverlay"
import ProductGrid from "@/components/ProductGrid"
import { Product } from "@/lib/db"

// The 3D model is only downloaded if the video cannot play.
const KratosScrollCanvas = dynamic(() => import("./KratosScrollCanvas"), { ssr: false })

export default function PeachwebLandingExperience({ products }: { products: Product[] }) {
  const [videoFailed, setVideoFailed] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const onFail = useCallback(() => setVideoFailed(true), [])

  // Scroll progress is only needed by the 3D fallback.
  useEffect(() => {
    if (!videoFailed) return
    const handle = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)))
    }
    window.addEventListener("scroll", handle, { passive: true })
    handle()
    return () => window.removeEventListener("scroll", handle)
  }, [videoFailed])

  const collection = <ProductGrid products={products} />

  return (
    <div className={`relative min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black ${videoFailed ? "overflow-hidden" : ""}`}>
      {videoFailed ? (
        <>
          <KratosScrollCanvas scrollProgress={scrollProgress} />
          <ScrollStoryOverlay scrollProgress={scrollProgress} />
          <div className="relative z-20 pb-28 pt-16 border-t border-white/10 bg-gradient-to-b from-transparent via-black/85 to-black">
            {collection}
            <div className="mx-auto max-w-[40rem] px-4">
              <StorePanel compact contact />
            </div>
          </div>
        </>
      ) : (
        <ScrollVideoScroller onFail={onFail}>{collection}</ScrollVideoScroller>
      )}
    </div>
  )
}
