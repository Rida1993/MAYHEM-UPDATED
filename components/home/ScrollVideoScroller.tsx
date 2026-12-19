"use client"

import type { ReactNode } from "react"
import OurStory from "./OurStory"
import Embers from "./Embers"
import { useEffect, useRef, useState } from "react"
import { ArrowDown, ShoppingBag } from "lucide-react"

const VIDEO_DESKTOP = "/video/home-scroll.mp4"
const VIDEO_MOBILE = "/video/home-scroll-mobile.mp4"
const POSTER = "/video/home-scroll-poster.jpg"

type Chapter = { from: number; to: number; side: "left" | "right"; title: string; text: string }

// The video runs ~5s: whole statue → split into parts → supports added → resin printer.
const CHAPTERS: Chapter[] = [
  { from: 0.6, to: 0.79, side: "left", title: "Supported for printing", text: "Fine supports hold each part in place while it is built layer by layer." },
]

const STAGES = [
  { until: 0.2, label: "Our Story" },
  { until: 0.38, label: "Split for print" },
  { until: 0.48, label: "Collection" },
  { until: 0.8, label: "Supports added" },
  { until: 1.01, label: "Resin printing" },
]

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n))
const fade = (p: number, from: number, to: number, edge = 0.03) =>
  clamp(Math.min((p - from) / edge, (to - p) / edge))

export default function ScrollVideoScroller({ onFail, children }: { onFail?: () => void; children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null)
  const collectionRef = useRef<HTMLDivElement>(null)
  const storyRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [progress, setProgress] = useState(0)

  // Pick the lighter file on small screens.
  useEffect(() => {
    setSrc(window.matchMedia("(max-width: 768px)").matches ? VIDEO_MOBILE : VIDEO_DESKTOP)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section || !src) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let running = false
    let current = 0
    let lastSet = -1
    let lastP = -1

    const readProgress = () => {
      const r = section.getBoundingClientRect()
      const max = r.height - window.innerHeight
      // Reserve the first chapter for the full story, including wrapped mobile text.
      const end = (storyRef.current?.offsetTop ?? 0) + (storyRef.current?.offsetHeight ?? 0)
      if (!end || max <= end) return 0
      const y = -r.top
      const intro = window.innerHeight * 0.55
      if (y < intro) return 0.065 * clamp(y / intro)
      // Bring the cards into view before the separated-parts frame, then hold it.
      const collection = collectionRef.current
      if (!collection) return 0
      const enter = collection.offsetTop - window.innerHeight * 0.7
      const leave = collection.offsetTop + collection.offsetHeight - window.innerHeight * 0.35
      if (y < enter) return 0.065 + 0.285 * clamp((y - intro) / (enter - intro))
      if (y < end) return 0.35 + 0.08 * (y - enter) / (end - enter)
      if (y <= leave) return 0.43
      return 0.43 + 0.57 * clamp((y - leave) / (max - leave))
    }

    const tick = () => {
      if (!running) return
      const p = readProgress()
      if (Math.abs(p - lastP) > 0.0004) {
        lastP = p
        setProgress(p)
      }
      if (video.duration && !video.seeking) {
        const target = p * video.duration
        current = reduceMotion ? target : current + (target - current) * 0.2
        if (Math.abs(current - lastSet) > 0.008) {
          video.currentTime = Math.min(current, video.duration - 0.01)
          lastSet = current
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // Only run the loop while the scroller is on (or near) screen.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "200px 0px" }
    )
    io.observe(section)

    const onMeta = () => {
      setReady(true)
      // iOS Safari only seeks reliably after the video has been "played" once.
      video.play().then(() => video.pause()).catch(() => {})
    }
    if (video.readyState >= 1) onMeta()
    else video.addEventListener("loadedmetadata", onMeta, { once: true })

    // If the video cannot load or play, hand over to the 3D model.
    const fail = () => onFail?.()
    video.addEventListener("error", fail)
    const timeout = window.setTimeout(() => {
      if (video.readyState < 1) fail()
    }, 8000)

    return () => {
      stop()
      io.disconnect()
      video.removeEventListener("loadedmetadata", onMeta)
      video.removeEventListener("error", fail)
      window.clearTimeout(timeout)
    }
  }, [src, onFail])

  const heroOpacity = clamp(1 - progress / 0.065)
  const finalOpacity = clamp((progress - 0.82) / 0.06)
  const stage = STAGES.find((s) => progress < s.until)?.label ?? STAGES[STAGES.length - 1].label

  return (
    <section ref={sectionRef} className="relative bg-black" aria-label="How a MAYHEM LABO collectible is made">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Scrubbed video */}
        <video
          ref={videoRef}
          src={src ?? undefined}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden
          className={`absolute inset-0 h-full w-full object-contain md:object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-70"}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />

        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" style={{ opacity: heroOpacity }} />
        <Embers />

        {/* Stage label */}
        <div className="absolute right-4 top-28 lg:top-20 max-lg:invisible z-20 flex items-center gap-2.5 rounded-full border border-red-500/30 bg-black/60 px-3.5 py-1.5 backdrop-blur-md sm:right-6">
          <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_#ff1a1a]" />
          <span className="text-[11px] font-semibold tracking-wide text-red-300">{stage}</span>
        </div>

        {/* Progress bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-0.5 bg-white/10">
          <div className="h-full bg-red-500" style={{ width: `${progress * 100}%` }} />
        </div>

        {/* Intro */}
        <div
          className="absolute inset-y-0 left-0 z-10 [@media(max-height:540px)]:scale-[0.72] [@media(max-height:540px)]:origin-left flex w-full max-w-[38rem] flex-col items-start justify-center px-6 text-left sm:left-[4%] lg:w-1/2"
          style={{ opacity: heroOpacity, pointerEvents: heroOpacity < 0.2 ? "none" : "auto" }}
        >
          <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-neutral-400">WELCOME TO</p>
          <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight drop-shadow-2xl sm:text-7xl md:text-[min(8vw,6rem)]">
            Mayhem
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-300 bg-clip-text text-transparent">Labo.</span>
          </h1>
          <p className="mt-5 text-xl font-semibold text-neutral-200 sm:text-2xl">Where ideas take shape</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
            3D printed collectibles and custom models, from sculpt to finished piece. Scroll to watch one being made.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-start gap-3">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.45)] transition hover:from-red-500 hover:to-orange-400"
            >
              <ShoppingBag size={16} /> Shop collectibles
            </a>
            <span className="flex items-center gap-2 text-sm text-neutral-400">
              Scroll <ArrowDown size={14} className="animate-bounce" />
            </span>
          </div>
        </div>

        {/* Story chapters */}
        {CHAPTERS.map((c) => {
          const o = fade(progress, c.from, c.to)
          return (
            <div
              key={c.title}
              className={`pointer-events-none absolute bottom-[12%] z-10 w-[min(26rem,calc(100%-3rem))] ${
                c.side === "left" ? "left-6 md:left-[8%]" : "right-6 md:right-[8%]"
              }`}
              style={{ opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}
            >
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300 sm:text-base">{c.text}</p>
            </div>
          )
        })}

        {/* Final call to action */}
        <div
          className="absolute inset-x-0 bottom-[10%] z-10 flex flex-col items-center px-6 text-center"
          style={{ opacity: finalOpacity, pointerEvents: finalOpacity < 0.3 ? "none" : "auto" }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Printed in resin, finished by hand.</h2>
          <p className="mt-3 max-w-md text-sm text-neutral-300 sm:text-base">
            Order a standard collectible or request your own model. Cash on delivery across Pakistan.
          </p>
          <a
            href="#products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.4)] transition hover:from-red-500 hover:to-orange-400"
          >
            View collectibles <ArrowDown size={14} />
          </a>
        </div>
      </div>
      <div ref={storyRef} className="mt-[65vh] overflow-clip">
        <OurStory />
      </div>
      <div ref={collectionRef} className="relative z-20 mt-[16vh] bg-gradient-to-b from-transparent via-black/60 to-transparent pb-24">
        {children}
      </div>
      <div aria-hidden className="h-[350vh]" />
    </section>
  )
}
