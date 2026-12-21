"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Product } from "@/lib/db"

const galleryThumbnails = new Map([
  ["/wukong/Wukong-Hero-3.png", "/wukong/Wukong-Gallery-01.png"],
  ["/mha/MHA-Hero.png", "/mha/MHA-Gallery-01.png"],
  ["/csm/ChainsawMan-Hero.png", "/csm/Gallery 01.png"],
])

export default function ProductCard({ product }: { product: Product }) {
  const thumbnail = galleryThumbnails.get(product.thumbnail) || product.thumbnail || "/placeholder.png"
  const formattedPrice = `Rs. ${Number(product.price).toLocaleString()}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <Link
        href={`/product/${product.handle}`}
        className="group block bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 hover:border-amber-500/40 p-4 rounded-3xl transition-all duration-300 shadow-xl hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)] hover:-translate-y-1"
      >
        <div className="aspect-square bg-neutral-900/60 rounded-2xl overflow-hidden relative border border-white/5 shadow-inner">
          <Image
            src={thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {product.category && (
            <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-amber-300 border border-amber-500/30 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
              {product.category}
            </span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-3 px-1">
          <div>
            <h3 className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
              {product.title}
            </h3>
            <p className="mt-1 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-sm font-bold text-amber-400 block">{formattedPrice}</span>
            <span className="text-[10px] text-neutral-400 block mt-0.5">COD Available</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
