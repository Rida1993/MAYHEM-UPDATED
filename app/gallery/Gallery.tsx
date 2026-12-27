"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import Embers from "@/components/home/Embers"
import styles from "./gallery.module.css"

type Item = { handle: string; title: string; category?: string | null; image: string; price: string }
const number = (n: number) => String(n).padStart(2, "0")

export default function Gallery({ items }: { items: Item[] }) {
  const [position, setPosition] = useState(0)
  const rail = useRef<HTMLDivElement>(null)
  const start = useRef<number | null>(null)
  const dragged = useRef(false)
  const count = items.length
  const index = (n: number) => ((n % count) + count) % count
  const current = index(position)

  useEffect(() => {
    if (count < 2) return
    const keys = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || el.getBoundingClientRect().bottom < 95) return
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault()
        if (!e.repeat) setPosition(p => p + (e.key === "ArrowLeft" ? -1 : 1))
      }
    }
    let last = 0
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      // Leave vertical scrolling free so visitors can reach the catalog below.
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (Math.abs(delta) < 2) return
      e.preventDefault()
      if (Date.now() - last < 650) return
      last = Date.now()
      setPosition(p => p + Math.sign(delta))
    }
    const el = rail.current!
    window.addEventListener("keydown", keys)
    el.addEventListener("wheel", wheel, { passive: false })
    return () => {
      window.removeEventListener("keydown", keys)
      el.removeEventListener("wheel", wheel)
    }
  }, [count])

  return (
    <section className={styles.gallery} aria-label="Product gallery" aria-roledescription="carousel">
      <Embers />
      <h1 className={styles.heading}>Product gallery</h1>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id="gallery-curve" clipPathUnits="objectBoundingBox">
            <path d="M0 .04 Q.5 -.04 1 .04 V.96 Q.5 1.04 0 .96 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className={styles.rail} ref={rail}
        onDragStart={e => e.preventDefault()}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0 || count < 2) return
          start.current = e.clientX
          dragged.current = false
        }}
        onPointerMove={e => {
          if (start.current === null || !e.isPrimary || !e.buttons) return
          const dx = e.clientX - start.current
          if (Math.abs(dx) < 8) return
          dragged.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          e.currentTarget.style.setProperty("--drag", Math.max(-140, Math.min(140, dx * .6)) + "px")
        }}
        onPointerUp={e => {
          if (start.current === null) return
          const dx = e.clientX - start.current
          if (Math.abs(dx) > 36) setPosition(p => p - Math.sign(dx))
          start.current = null
          e.currentTarget.style.removeProperty("--drag")
        }}
        onPointerCancel={e => {
          start.current = null
          e.currentTarget.style.removeProperty("--drag")
        }}
        onClickCapture={e => {
          if (dragged.current && e.detail) { e.preventDefault(); e.stopPropagation() }
        }}
      >
        {(count > 1 ? [-2,-1,0,1,2] : [0]).map(offset => {
          const n = position + offset
          const item = items[index(n)]
          const active = offset === 0
          const [name, ...edition] = item.title.split(/\s+[–—-]\s+/)
          return (
            <article key={n} className={styles.panel} data-offset={offset} aria-hidden={!active}>
              <Image src={item.image} alt="" fill sizes="(max-width: 700px) 85vw, 38vw" className={styles.art} priority={active} />
              <Link href={'/product/' + item.handle} className={styles.content} tabIndex={active ? 0 : -1}
                aria-label={'View ' + item.title}
                onClick={e => {
                  if (!active) { e.preventDefault(); setPosition(n) }
                }}>
                <div className={styles.copy}>
                  <span className={styles.category}>{item.category || "Mayhem Labo"}</span>
                  <h2>{name}</h2>
                  {edition.length > 0 && <p>{edition.join(" – ")}</p>}
                  <strong>{item.price}</strong>
                  <span className={styles.cta}>View product <ArrowUpRight size={16} /></span>
                </div>
              </Link>
            </article>
          )
        })}
      </div>
      <div className={styles.controls}>
        <button aria-label="Previous product" disabled={count < 2} onClick={() => setPosition(p => p - 1)}><ArrowLeft size={20} /></button>
        <div aria-live="polite" aria-atomic="true">
          <svg viewBox="0 0 100 16" width="100" aria-hidden>
            <path d="M2 14 Q50 -9 98 14" fill="none" stroke="#ffffff45" />
            <circle cx="50" cy="3" r="3" fill="#ff4934" />
          </svg>
          <span className="sr-only">{items[current].title}</span>
          {number(current + 1)} <span className="text-red-500">/</span> {number(count)}
        </div>
        <button aria-label="Next product" disabled={count < 2} onClick={() => setPosition(p => p + 1)}><ArrowRight size={20} /></button>
      </div>
      <a href="#products" className="relative mx-auto -mt-2 inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 transition hover:text-red-400">
        Browse all products <ArrowDown size={15} className="text-red-400" />
      </a>
    </section>
  )
}
