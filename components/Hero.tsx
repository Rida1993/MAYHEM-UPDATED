"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="h-[85vh] flex flex-col items-center justify-center text-center px-6 bg-neutral-50">
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-semibold tracking-tight"
      >
        Designed for what matters.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="mt-4 text-neutral-500 max-w-md"
      >
        Explore our curated collection — five products, made deliberately.
      </motion.p>
      <motion.a
        href="#products"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="mt-8 px-6 py-3 bg-neutral-900 text-white rounded-full text-sm hover:bg-neutral-700 transition"
      >
        Shop Now
      </motion.a>
    </section>
  )
}
