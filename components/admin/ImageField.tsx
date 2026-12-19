"use client"

import { useRef, useState } from "react"
import { ImagePlus, X } from "lucide-react"

const MAX_SIDE = 1600

function compress(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const ratio = Math.min(1, MAX_SIDE / Math.max(img.width, img.height))
      const canvas = document.createElement("canvas")
      canvas.width = Math.round(img.width * ratio)
      canvas.height = Math.round(img.height * ratio)
      const ctx = canvas.getContext("2d")
      if (!ctx) return reject(new Error("Canvas unavailable"))
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL("image/jpeg", 0.82))
    }
    img.onerror = () => reject(new Error("Could not read that image"))
    img.src = url
  })
}

export const inputClass =
  "w-full rounded-lg border border-white/10 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-red-500/60 focus:outline-none"

export default function ImageField({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState("")
  const isData = value.startsWith("data:")

  const pick = async (file?: File | null) => {
    if (!file) return
    setError("")
    try {
      onChange(await compress(file))
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed")
    }
  }

  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-neutral-300">{label}</label>
      <div className="flex items-start gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-neutral-900">
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="m-auto mt-5 text-neutral-600" size={20} />}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            className={inputClass}
            placeholder="Paste an image link, or upload"
            value={isData ? "" : value}
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => fileRef.current?.click()} className="rounded-md border border-white/15 px-2.5 py-1 text-xs text-neutral-200 hover:bg-white/10">
              Upload image
            </button>
            {value && (
              <button type="button" onClick={() => onChange("")} className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white">
                <X size={12} /> Remove
              </button>
            )}
            {isData && <span className="text-xs text-emerald-400">Uploaded and compressed</span>}
          </div>
          {hint && <p className="text-xs text-neutral-500">{hint}</p>}
          {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = "" }} />
    </div>
  )
}
