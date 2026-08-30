"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Camera, Sun, Zap, Cpu, Sparkles, Shield, Check } from "lucide-react"

export default function ScrollFeatureStory() {
  return (
    <div className="space-y-32 py-20 overflow-hidden">
      {/* 1. Camera Section */}
      <section id="camera" className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-pink-600 bg-pink-50 border border-pink-200 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-4">
              <Camera size={14} /> 50MP Triple Camera
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
              Capture your world in ultra-crisp detail.
            </h2>
            <p className="mt-4 text-base text-neutral-600 leading-relaxed">
              Equipped with a high-resolution 50MP Main Sensor with Optical Image Stabilization (OIS), ultra-wide lens, and dedicated macro sensor. Take crisp, blur-free shots in daylight and low-light Nightography scenes.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-neutral-200 text-left">
              <div>
                <span className="text-2xl font-bold text-neutral-900">50 MP</span>
                <p className="text-xs text-neutral-500 mt-0.5">OIS Main Camera</p>
              </div>
              <div>
                <span className="text-2xl font-bold text-neutral-900">8 MP</span>
                <p className="text-xs text-neutral-500 mt-0.5">Ultra-Wide 120°</p>
              </div>
              <div>
                <span className="text-2xl font-bold text-neutral-900">13 MP</span>
                <p className="text-xs text-neutral-500 mt-0.5">Front Selfie Cam</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-neutral-900 border border-neutral-800"
          >
            <Image
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&auto=format&fit=crop&q=80"
              alt="50MP Camera Sample"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md rounded-2xl p-4 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-pink-400 font-bold block">Nightography Shot</span>
                <span className="text-[11px] text-neutral-300">ISO 100 · 1/250s · f/1.8 OIS</span>
              </div>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">50MP High-Res</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Display Section */}
      <section id="display" className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-neutral-900 border border-neutral-800 order-2 lg:order-1"
          >
            <Image
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1000&auto=format&fit=crop&q=80"
              alt="120Hz Super AMOLED Display"
              fill
              className="object-cover"
            />
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md rounded-2xl px-4 py-2 text-white text-xs font-semibold flex items-center gap-2">
              <Sun size={14} className="text-amber-400" /> 1,000 Nits Vision Booster
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-4">
              <Sparkles size={14} /> 6.7&quot; Super AMOLED
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
              Fluid visuals. Immersive gaming.
            </h2>
            <p className="mt-4 text-base text-neutral-600 leading-relaxed">
              The expansive 6.7-inch FHD+ Super AMOLED display with 120Hz refresh rate delivers silky-smooth navigation and hyper-vivid colors even under direct sunlight with Vision Booster technology.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-neutral-700">
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check size={12} />
                </span>
                <span>120Hz Adaptive Refresh Rate for ultra-smooth scrolling</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check size={12} />
                </span>
                <span>FHD+ Resolution (1080 x 2340) with 16M color depth</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check size={12} />
                </span>
                <span>Eye Comfort Shield certification for reduced blue light</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. Performance & Battery Section */}
      <section id="performance" className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-10 rounded-3xl bg-neutral-900 text-white border border-neutral-800 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                5,000 mAh All-Day Battery
              </h3>
              <p className="mt-3 text-neutral-400 text-sm leading-relaxed">
                Stream up to 24 hours of video or game for hours on end with the intelligent power-saving battery management.
              </p>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-amber-400">45W</span>
                <span className="text-sm text-neutral-300">Super Fast Charging 2.0</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="p-8 sm:p-10 rounded-3xl bg-neutral-900 text-white border border-neutral-800 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <Cpu size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Octa-Core 5G Processor
              </h3>
              <p className="mt-3 text-neutral-400 text-sm leading-relaxed">
                Experience lightning-fast app launches, heavy multitasking, and low-latency online gaming with built-in vapor chamber cooling.
              </p>
              <div className="mt-8 flex items-baseline gap-4">
                <div>
                  <span className="text-3xl font-extrabold text-blue-400">8 GB</span>
                  <span className="text-xs text-neutral-400 block">RAM + RAM Plus</span>
                </div>
                <div className="border-l border-neutral-700 pl-4">
                  <span className="text-3xl font-extrabold text-blue-400">256 GB</span>
                  <span className="text-xs text-neutral-400 block">Expandable to 1TB</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
