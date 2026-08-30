"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Volume2, VolumeX, Play, Pause, ArrowDown, ShoppingBag, Box } from "lucide-react"
import { Product } from "@/lib/db"

export default function HeroVideoShowcase({
  product,
  onOrderClick,
}: {
  product: Product
  onOrderClick: () => void
}) {
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const isImageOnly = !product.video_url
  const isCollectible = product.category === "Collectibles"

  return (
    <section className="relative w-full min-h-[92vh] flex items-center justify-center bg-black overflow-hidden text-white">
      {/* Background: Video or Image */}
      {isImageOnly ? (
        <img
          src={product.thumbnail}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-cover opacity-70 scale-105"
          style={{ objectPosition: "center 20%" }}
        />
      ) : (
        <video
          ref={videoRef}
          src={product.video_url!}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster={product.thumbnail}
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 transition-all duration-1000"
        />
      )}

      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`text-xs sm:text-sm font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 backdrop-blur-md border ${
            isCollectible
              ? "text-amber-400 bg-amber-950/60 border-amber-500/30"
              : "text-pink-400 bg-pink-950/60 border-pink-500/30"
          }`}
        >
          {isCollectible
            ? "Limited Edition Collectible · Hand-Painted"
            : "Flagship Innovation · Cash on Delivery"}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight max-w-4xl"
        >
          {product.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-base sm:text-xl text-neutral-300 max-w-2xl font-light leading-relaxed"
        >
          {isCollectible
            ? `"Everything you've heard about him is true. The legends, the power... and the havoc."`
            : "Awesome Intelligence meets a sleek silhouette. Equipped with a 6.7\" 120Hz Super AMOLED display and 50MP OIS camera."}
        </motion.p>

        {/* Price & Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={onOrderClick}
            className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 rounded-full text-base font-semibold hover:bg-neutral-200 transition shadow-2xl flex items-center justify-center gap-2 group"
          >
            <ShoppingBag size={18} className="group-hover:scale-110 transition" />
            <span>Order (COD) — Rs. {Number(product.price).toLocaleString()}</span>
          </button>

          <a
            href="#3d-experience"
            className="w-full sm:w-auto px-8 py-4 bg-white/15 hover:bg-white/25 text-white border border-white/20 rounded-full text-base font-medium transition backdrop-blur-md flex items-center justify-center gap-2"
          >
            <Box size={18} />
            <span>Inspect in 3D</span>
          </a>
        </motion.div>

        {/* Feature Badges Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl pt-8 border-t border-white/15 text-left"
        >
          {isCollectible ? (
            <>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Scale</span>
                <span className="text-base font-bold text-white mt-1 block">1:6 Ratio</span>
                <span className="text-[11px] text-neutral-400">~30cm Tall</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Material</span>
                <span className="text-base font-bold text-white mt-1 block">Cold-Cast</span>
                <span className="text-[11px] text-neutral-400">Premium Resin</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Finish</span>
                <span className="text-base font-bold text-white mt-1 block">Hand-Painted</span>
                <span className="text-[11px] text-neutral-400">Multi-Layer</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Edition</span>
                <span className="text-base font-bold text-white mt-1 block">Limited</span>
                <span className="text-[11px] text-neutral-400">Hand-Numbered</span>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Display</span>
                <span className="text-base font-bold text-white mt-1 block">6.7&quot; 120Hz</span>
                <span className="text-[11px] text-neutral-400">Super AMOLED</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Camera</span>
                <span className="text-base font-bold text-white mt-1 block">50 MP OIS</span>
                <span className="text-[11px] text-neutral-400">Nightography</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Battery</span>
                <span className="text-base font-bold text-white mt-1 block">5,000 mAh</span>
                <span className="text-[11px] text-neutral-400">45W Fast Charge</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <span className="text-xs text-neutral-400 block">Performance</span>
                <span className="text-base font-bold text-white mt-1 block">5G Octa-Core</span>
                <span className="text-[11px] text-neutral-400">256GB Storage</span>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Video Controls (only when video exists) */}
      {!isImageOnly && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="p-3 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full border border-white/20 text-white transition"
            aria-label={isPlaying ? "Pause Video" : "Play Video"}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            onClick={toggleMute}
            className="p-3 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full border border-white/20 text-white transition"
            aria-label={isMuted ? "Unmute Video" : "Mute Video"}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      )}

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-neutral-400 text-xs gap-1 pointer-events-none animate-bounce">
        <span>Scroll to Explore</span>
        <ArrowDown size={14} />
      </div>
    </section>
  )
}
