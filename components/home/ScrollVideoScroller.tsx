"use client"

import type { ReactNode } from "react"
import BrandLogo from "../BrandLogo"
import StorePanel from "./StorePanel"
import OurStory from "./OurStory"
import Embers from "./Embers"
import { useEffect, useRef, useState } from "react"
import { ArrowDown, ShoppingBag } from "lucide-react"

const VIDEO_DESKTOP = "/video/home-scroll.mp4"
const VIDEO_MOBILE = "/video/home-scroll-mobile.mp4"
const POSTER = "/video/home-scroll-poster.jpg"

const STAGES = [
  { until: 0.2, label: "Our Story" },
  { until: 0.38, label: "" },
  { until: 0.48, label: "Collection" },
  { until: 0.8, label: "" },
  { until: 1.01, label: "Resin printing" },
]

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n))
const fade = (p: number, from: number, to: number, edge = 0.03) =>
  clamp(Math.min((p - from) / edge, (to - p) / edge))

export default function ScrollVideoScroller({ children }: { children: ReactNode }) {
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
    const header = document.querySelector("header")
    let headerHeight = 0
    const measureHeader = () => {
      headerHeight = header?.offsetHeight ?? 0
      section.style.setProperty("--header-height", headerHeight + "px")
    }
    measureHeader()
    const observer = new ResizeObserver(measureHeader)
    if (header) observer.observe(header)
    let raf = 0
    let running = false
    let current = 0
    let lastSet = -1
    let lastP = -1

    const readProgress = () => {
      const r = section.getBoundingClientRect()
      const available = window.innerHeight - headerHeight
      const max = r.height - available
      // Reserve the first chapter for the full story, including wrapped mobile text.
      const end = (storyRef.current?.offsetTop ?? 0) + (storyRef.current?.offsetHeight ?? 0)
      if (!end || max <= end) return 0
      const y = headerHeight - r.top
      const intro = available * 0.55
      if (y < intro) return 0.065 * clamp(y / intro)
      // Bring the cards into view before the separated-parts frame, then hold it.
      const collection = collectionRef.current
      if (!collection) return 0
      const enter = collection.offsetTop - available * 0.7
      const leave = collection.offsetTop + collection.offsetHeight - available * 0.35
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
      if (!video.error && video.duration && !video.seeking) {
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
      // iOS Safari only seeks reliably after the video has been "played" once.
      video.play().then(() => video.pause()).catch(() => {})
    }
    if (video.readyState >= 1) onMeta()
    else video.addEventListener("loadedmetadata", onMeta, { once: true })

    return () => {
      observer.disconnect()
      stop()
      io.disconnect()
      video.removeEventListener("loadedmetadata", onMeta)
    }
  }, [src])

  const heroOpacity = clamp(1 - progress / 0.065)
  const mediaPosition = `center ${50 - 38 * heroOpacity}%`
  const storeOpacity = fade(progress, 0.6, 0.79)
  const finalOpacity = clamp((progress - 0.82) / 0.06)
  const stage = STAGES.find((s) => progress < s.until)?.label ?? STAGES[STAGES.length - 1].label

  return (
    <section ref={sectionRef} className="relative bg-black" aria-label="How a MAYHEM LABO collectible is made">
      <div className="sticky top-[var(--header-height,0px)] flex h-[calc(100dvh-var(--header-height,0px))] w-full flex-col overflow-hidden">
        {/* Scrubbed video */}
        <div className="relative min-h-0 w-full flex-1 brightness-[1.45] contrast-[1.08] saturate-[1.12]">
          {!ready && (
            <div
              aria-hidden
              className="absolute inset-0 bg-contain bg-no-repeat md:!bg-center"
              style={{ backgroundImage: `url(${POSTER})`, backgroundPosition: mediaPosition }}
            />
          )}
          <video
            ref={videoRef}
            src={src ?? undefined}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden
            onLoadedData={() => setReady(true)}
            onError={() => setReady(false)}
            className="absolute inset-0 h-full w-full object-contain md:!object-center"
            style={{ opacity: ready ? 1 : 0, objectPosition: mediaPosition }}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/80 via-black/15 to-transparent md:block" style={{ opacity: heroOpacity }} />
        <Embers />

        {/* Stage label */}
        {stage && <div className="absolute right-4 top-4 max-lg:invisible z-20 flex items-center gap-2.5 rounded-full border border-red-500/30 bg-black/60 px-3.5 py-1.5 backdrop-blur-md sm:right-6">
          <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_#ff1a1a]" />
          <span className="text-[11px] font-semibold tracking-wide text-red-300">{stage}</span>
        </div>}

        {/* Progress bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-0.5 bg-white/10">
          <div className="h-full bg-red-500" style={{ width: `${progress * 100}%` }} />
        </div>

        {/* Intro */}
        <div
          className="absolute inset-y-0 left-0 z-10 [@media(max-height:540px)]:scale-[0.72] [@media(max-height:540px)]:origin-left flex w-full max-w-[38rem] flex-col items-start justify-center px-6 text-left sm:left-[4%] md:w-1/2 [@media(max-width:767px)_and_(orientation:portrait)]:pt-[min(56vw,40dvh)]"
          style={{ opacity: heroOpacity, pointerEvents: heroOpacity < 0.2 ? "none" : "auto" }}
        >
          <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-neutral-400">WELCOME TO</p>
          <h1 className="w-full max-w-[29rem] drop-shadow-2xl">
            <BrandLogo wordmarkOnly />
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

        <div
          className="relative z-10 grid shrink-0"
          style={{ gridTemplateRows: storeOpacity + "fr", opacity: storeOpacity }}
          inert={storeOpacity < 0.3}
        >
          <div className="overflow-hidden">
            <div className="mx-auto w-full max-w-[42rem] px-4 pb-4">
              <StorePanel compact />
            </div>
          </div>
        </div>

        {/* Final call to action */}
        <div
          className="relative z-10 grid shrink-0 md:absolute md:left-[7%] md:top-[41%] md:block md:w-[38%] md:max-w-[40rem] md:-translate-y-1/2"
          style={{ gridTemplateRows: finalOpacity + "fr", opacity: finalOpacity }}
          inert={finalOpacity < 0.3}
        >
          <div className="overflow-hidden md:overflow-visible">
            <div className="mx-auto max-w-[42rem] px-4 pb-4 md:p-0">
              <StorePanel compact contact />
            </div>
          </div>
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
