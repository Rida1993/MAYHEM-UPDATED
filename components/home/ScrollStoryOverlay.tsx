"use client"

import OurStory from "./OurStory"
import { motion } from "framer-motion"
import { ArrowDown, ShoppingBag, Sparkles } from "lucide-react"

interface ScrollStoryOverlayProps {
  scrollProgress: number
}

export default function ScrollStoryOverlay({ scrollProgress }: ScrollStoryOverlayProps) {
  // Phase indicator
  const phaseLabel =
    scrollProgress < 0.35 ? "HAND-PAINTED FINISH"
    : scrollProgress < 0.7 ? "DIGITAL CLAY SCULPT"
    : "WIREFRAME MESH"

  return (
    <div className="relative z-10 text-white pointer-events-none select-none">

      {/* ── Minimal Floating Phase Pill (Top Right) ────── */}
      <div className="fixed top-20 right-6 z-30 flex items-center gap-2.5 pointer-events-none bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-red-500/30">
        <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ff1a1a] animate-pulse" />
        <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-red-400">
          {phaseLabel}
        </span>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          HERO SECTION — MAYHEM LABO & Tagline
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="min-h-[100vh] flex flex-col items-center justify-center text-center px-6 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl mr-auto lg:ml-[4%] flex flex-col items-start text-left"
        >
          {/* Sub-tag */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs uppercase font-bold tracking-[4px] backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <Sparkles size={13} /> 3D PRINTING & CUSTOM COLLECTIBLES
          </span>

          {/* Main Brand Title */}
          <div className="text-xs sm:text-sm font-extrabold tracking-[8px] text-neutral-400 uppercase mb-2">
            WELCOME TO
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-[min(8vw,7rem)] font-black tracking-tight uppercase leading-[0.92] drop-shadow-2xl">
            MAYHEM<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-amber-300">
              LABO.
            </span>
          </h1>

          {/* Main Tagline */}
          <p className="mt-6 text-xl sm:text-2xl md:text-3xl text-neutral-200 font-semibold tracking-tight">
            "Where Ideas Take Shape"
          </p>

          {/* Description */}
          <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-lg leading-relaxed font-light">
            Premier high-definition 3D printed collectibles, bespoke action figures, and custom engineered models crafted with museum-grade precision.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#products"
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-full text-sm uppercase tracking-wider hover:from-red-500 hover:to-orange-400 transition-all shadow-[0_0_30px_rgba(220,38,38,0.45)] flex items-center gap-2 group"
            >
              <ShoppingBag size={17} className="group-hover:scale-110 transition-transform" />
              <span>Explore 3D Store</span>
            </a>
            <button
              onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })}
              className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full text-sm font-medium backdrop-blur-md transition flex items-center gap-2"
            >
              <span>Scroll to Deconstruct</span>
              <ArrowDown size={13} className="animate-bounce" />
            </button>
          </div>

          {/* Scroll cue */}
          <div className="mt-14 flex flex-col items-center gap-2 opacity-40">
            <div className="w-px h-10 bg-gradient-to-b from-red-500/70 to-transparent" />
            <span className="text-[9px] uppercase tracking-[5px] text-red-500">Scroll</span>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SPACER SECTIONS FOR SCROLLING (Clay & Wireframe)
          The 3D model moves smoothly left and right across the view.
      ══════════════════════════════════════════════════════════════════════ */}
      <OurStory />
      <section className="min-h-[100vh]" />

      {/* ══════════════════════════════════════════════════════════════════════
          STORE TRANSITION — Bottom
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 pointer-events-auto">
        <div className="max-w-xl bg-black/75 backdrop-blur-2xl border border-red-500/20 p-8 sm:p-12 rounded-3xl shadow-[0_0_60px_rgba(220,38,38,0.12)]">
          <p className="text-xs uppercase tracking-[4px] text-red-400 font-bold mb-2">MAYHEM LABO STORE</p>
          <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Custom 3D Printed<br />Masterpieces.
          </h3>
          <p className="mt-3 text-sm text-neutral-400 max-w-sm mx-auto">
            Order standard collectibles or request personalized 3D models. 100% Cash on Delivery nationwide.
          </p>
          <div className="mt-7">
            <a
              href="#products"
              className="inline-flex items-center gap-2.5 px-9 py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-full text-sm uppercase tracking-wider hover:from-red-500 hover:to-orange-400 transition shadow-[0_0_30px_rgba(220,38,38,0.4)]"
            >
              View 3D Collectibles <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
