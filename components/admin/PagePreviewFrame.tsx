"use client"

import { ReactNode, useEffect, useRef, useState } from "react"

/** Renders children at a fixed desktop width, scaled to fit, and keeps scrolling correct. */
export default function PagePreviewFrame({ children, designWidth = 1280 }: { children: ReactNode; designWidth?: number }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.4)
  const [innerHeight, setInnerHeight] = useState(1000)

  useEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const measure = () => {
      setScale(Math.min(1, o.clientWidth / designWidth))
      setInnerHeight(i.offsetHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(o)
    ro.observe(i)
    return () => ro.disconnect()
  }, [designWidth])

  return (
    <div ref={outer} className="h-full w-full overflow-y-auto overflow-x-hidden bg-black">
      <div style={{ height: innerHeight * scale, position: "relative" }}>
        {/* transform makes position:fixed children (the page nav) stay inside this box */}
        <div ref={inner} style={{ width: designWidth, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0 }}>
          {children}
        </div>
      </div>
    </div>
  )
}
