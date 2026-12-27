"use client"

import { ReactNode, useMemo, useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Eye, ExternalLink, Plus, Save, Trash2, X } from "lucide-react"
import type { Product } from "@/lib/db"
import { ProductDetails, THEME_OPTIONS, slugify } from "@/lib/product-details"
import { saveProduct } from "@/lib/actions/products"
import CollectibleProductPage from "@/components/collectible/CollectibleProductPage"
import PagePreviewFrame from "./PagePreviewFrame"
import ImageField, { inputClass } from "./ImageField"

export type EditorInitial = {
  id?: string
  title: string
  handle: string
  price: string
  category: string
  in_stock: boolean
  description: string
  thumbnail: string
  model3d_url: string
  colors?: Product["colors"]
  details: ProductDetails
}

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {hint && <p className="mt-0.5 text-xs text-neutral-500">{hint}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-neutral-300">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
    </div>
  )
}

export default function ProductDetailEditor({ initial }: { initial: EditorInitial }) {
  const router = useRouter()
  const [f, setF] = useState(initial)
  const [handleTouched, setHandleTouched] = useState(Boolean(initial.id))
  const [fullPreview, setFullPreview] = useState(false)
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null)
  const [pending, startTransition] = useTransition()
  const [savedHandle, setSavedHandle] = useState(initial.id ? initial.handle : "")

  const set = <K extends keyof EditorInitial>(key: K, value: EditorInitial[K]) => setF((p) => ({ ...p, [key]: value }))
  const setD = <K extends keyof ProductDetails>(key: K, value: ProductDetails[K]) => setF((p) => ({ ...p, details: { ...p.details, [key]: value } }))

  const updateList = <T,>(key: "specBadges" | "features" | "additionalFeatures" | "gallery", index: number, patch: Partial<T>) =>
    setD(key, ((f.details[key] ?? []) as unknown as T[]).map((item, i) => (i === index ? { ...item, ...patch } : item)) as never)
  const removeAt = (key: "specBadges" | "features" | "additionalFeatures" | "gallery", index: number) =>
    setD(key, ((f.details[key] ?? []) as unknown[]).filter((_, i) => i !== index) as never)

  const [modelFile, setModelFile] = useState<File>()
  const colors = f.colors ?? []
  const featureFields = (key: "features" | "additionalFeatures") => (
            <div className="space-y-3">
              <p className="text-xs font-medium text-neutral-300">Features</p>
              {(f.details[key] ?? []).map((ft, i) => (
                <div key={i} className="rounded-xl border border-white/10 p-3">
                  <div className="flex gap-2">
                    <input className={inputClass} placeholder="Feature title" value={ft.title} onChange={(e) => updateList<{ title: string }>(key, i, { title: e.target.value })} />
                    <button type="button" aria-label="Remove feature" onClick={() => removeAt(key, i)} className="px-1 text-neutral-500 hover:text-white"><Trash2 size={15} /></button>
                  </div>
                  <textarea className={`${inputClass} mt-2`} rows={2} placeholder="Describe it" value={ft.text} onChange={(e) => updateList<{ text: string }>(key, i, { text: e.target.value })} />
                </div>
              ))}
              <button type="button" onClick={() => setD(key, [...(f.details[key] ?? []), { title: "", text: "" }])} className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"><Plus size={13} /> Add a feature</button>
            </div>
  )
  const visibility = (key: import("@/lib/product-details").PageSection) => (
    <label className="flex items-center gap-2 text-sm text-neutral-200">
      <input type="checkbox" checked={!f.details.hidden?.[key]} onChange={e => setD("hidden", { ...f.details.hidden, [key]: !e.target.checked })} />
      Show on product page
    </label>
  )

  // Product object that drives both the preview and the live page
  const previewProduct: Product = useMemo(
    () => ({
      id: f.id || "preview",
      title: f.title || "Product name",
      handle: f.handle || "preview",
      description: f.description,
      price: Number(f.price) || 0,
      thumbnail: f.thumbnail,
      category: f.category,
      in_stock: f.in_stock,
      model3d_url: modelFile?.name || f.model3d_url || undefined,
      colors: f.colors,
      details: f.details,
    }),
    [f, modelFile]
  )

  const save = () => {
    setMessage(null)
    startTransition(async () => {
      const upload = new FormData()
      if (modelFile) upload.set("model", modelFile)
      try {
        const res = await saveProduct({
          colors,
          id: f.id,
          title: f.title,
          handle: f.handle,
          description: f.description,
          price: Number(f.price),
          thumbnail: f.thumbnail,
          category: f.category,
          in_stock: f.in_stock,
          model3d_url: f.model3d_url,
          details: f.details,
        }, upload)
        if (res.success) {
          if (res.modelUrl) set("model3d_url", res.modelUrl)
          setModelFile(undefined)
          setSavedHandle(res.handle!)
          setMessage({ kind: "ok", text: "Saved. The product page and home page now show these changes." })
          if (!f.id) router.replace(`/admin/products/${res.handle}`)
          else router.refresh()
        } else {
          setMessage({ kind: "error", text: res.error || "Could not save." })
        }
      } catch {
        setMessage({ kind: "error", text: "Save failed. Check your connection and upload size." })
      }
    })
  }

  const homeCard = (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/5 bg-neutral-900">
        {f.thumbnail && <img src={f.thumbnail} alt="" className="h-full w-full object-cover" />}
        {f.category && <span className="absolute left-2 top-2 rounded-full border border-amber-500/30 bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">{f.category}</span>}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{f.title || "Product name"}</p>
          <p className="mt-1 line-clamp-2 text-xs text-neutral-400">{f.description || "Short description"}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-sm font-bold text-amber-400">Rs. {(Number(f.price) || 0).toLocaleString()}</p>
          <p className="text-[10px] text-neutral-400">COD Available</p>
        </div>
      </div>
    </div>
  )

  return (
    <main className="mx-auto max-w-[1500px] px-4 pb-24 pt-6 sm:px-6">
      {/* Top bar */}
      <div className="sticky top-[73px] z-30 -mx-4 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/admin/products" className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white">
            <ArrowLeft size={15} /> Products
          </Link>
          <h1 className="text-lg font-semibold">{f.id ? "Edit product page" : "New product page"}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setFullPreview(true)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
            <Eye size={15} /> Full-screen preview
          </button>
          {savedHandle && (
            <a href={`/product/${savedHandle}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
              <ExternalLink size={15} /> See product page
            </a>
          )}
          <button type="button" onClick={save} disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2 text-sm font-bold text-white disabled:opacity-60">
            <Save size={15} /> {pending ? "Saving…" : "Save product page"}
          </button>
        </div>
      </div>

      {message && (
        <div role="status" className={`mb-5 rounded-xl border px-4 py-3 text-sm ${message.kind === "ok" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-red-500/30 bg-red-500/10 text-red-300"}`}>
          {message.text}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
        {/* ── Form ── */}
        <div className="space-y-5">
          <Section title="Basics" hint="Shown on the home page card and the order section.">
            <Field label="Product name">
              <input className={inputClass} value={f.title} onChange={(e) => { set("title", e.target.value); if (!handleTouched) set("handle", slugify(e.target.value)) }} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Page address" hint={`Your page will be at /product/${f.handle || "…"}`}>
                <input className={inputClass} value={f.handle} onChange={(e) => { setHandleTouched(true); set("handle", slugify(e.target.value)) }} />
              </Field>
              <Field label="Category">
                <input className={inputClass} value={f.category} onChange={(e) => set("category", e.target.value)} placeholder="Collectibles" />
              </Field>
              <Field label="Price (Rs.)">
                <input className={inputClass} inputMode="numeric" value={f.price} onChange={(e) => set("price", e.target.value.replace(/[^\d.]/g, ""))} />
              </Field>
              <Field label="Availability">
                <label className="flex h-[38px] items-center gap-2 text-sm text-neutral-200">
                  <input type="checkbox" checked={f.in_stock} onChange={(e) => set("in_stock", e.target.checked)} /> In stock
                </label>
              </Field>
            </div>
            <Field label="Short description" hint={f.details.artworkOnly ? "Appears on the home card." : "Appears under the heading and on the home card."}>
              <textarea className={inputClass} rows={4} value={f.description} onChange={(e) => set("description", e.target.value)} />
            </Field>
            <ImageField label="Home page card image" value={f.thumbnail} onChange={(v) => set("thumbnail", v)} hint="Square images look best." />
          </Section>

          <Section title="1. Hero Banner" hint="The first screen of the product page.">
            {visibility("hero")}
            <ImageField label="Hero image" value={f.details.heroImage} onChange={(v) => setD("heroImage", v)} hint="Upload your full banner with lettering included. Leave empty to use the card image." />
            <Field label="Look">
              <div className="grid gap-2 sm:grid-cols-3">
                {THEME_OPTIONS.map((t) => (
                  <button key={t.value} type="button" onClick={() => setD("theme", t.value)} className={`rounded-xl border p-3 text-left ${f.details.theme === t.value ? "border-white/60 bg-white/10" : "border-white/10 hover:bg-white/5"}`}>
                    <span className="mb-2 block h-2 w-10 rounded-full" style={{ background: t.swatch }} />
                    <span className="block text-sm font-medium">{t.label}</span>
                    <span className="block text-xs text-neutral-500">{t.note}</span>
                  </button>
                ))}
              </div>
            </Field>
            <label className="flex items-center gap-2 text-sm text-neutral-200">
              <input type="checkbox" checked={Boolean(f.details.artworkOnly)} onChange={e => setD("artworkOnly", e.target.checked)} />
              Use image only and place the 3D button below the banner
            </label>
            {!f.details.artworkOnly && <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Small line above the heading"><input className={inputClass} value={f.details.eyebrow} onChange={(e) => setD("eyebrow", e.target.value)} /></Field>
              <Field label="Heading"><input className={inputClass} value={f.details.heading} onChange={(e) => setD("heading", e.target.value)} /></Field>
            </div>
            <Field label="Line under the heading"><input className={inputClass} value={f.details.edition} onChange={(e) => setD("edition", e.target.value)} /></Field>
            <Field label="Quote" hint="Optional. Shown in quotation marks.">
              <textarea className={inputClass} rows={2} value={f.details.quote} onChange={(e) => setD("quote", e.target.value)} />
            </Field>
            </div>}
          </Section>

          <Section title="2. Interactive 360° 3D Viewer" hint="Optional. Without a model file or link, the 3D section is hidden.">
            {visibility("model")}
            <Field label="Upload 3D model (.glb, up to 25 MB)" hint="Saving uploads the model to public Supabase Storage and replaces the link below.">
              <input type="file" accept=".glb" className={inputClass} onChange={e => {
                const file = e.target.files?.[0]
                e.target.value = ""
                if (file && file.size > 25 * 1024 * 1024) return setMessage({ kind: "error", text: "Choose a GLB under 25 MB." })
                setModelFile(file)
              }} />
              {modelFile && <button type="button" onClick={() => setModelFile(undefined)}>Remove {modelFile.name} ×</button>}
            </Field>
            <Field label="Finish colors" hint="Select a finish to preview a tint on the model.">
              {colors.map((color, i) => (
                <div key={i} className="mb-2 flex items-center gap-2">
                  <input aria-label="Finish color" type="color" value={color.hex} onChange={e => set("colors", colors.map((c,j) => i === j ? {...c, hex: e.target.value} : c))} />
                  <input aria-label="Finish name" className={inputClass} value={color.name} onChange={e => set("colors", colors.map((c,j) => i === j ? {...c, name: e.target.value} : c))} />
                  <button type="button" aria-label="Remove finish" onClick={() => set("colors", colors.filter((_,j) => j !== i))}><X size={16} /></button>
                </div>
              ))}
              <button type="button" className="text-xs text-red-400" onClick={() => set("colors", [...colors, { name: "Finish " + (colors.length + 1), hex: "#ffffff" }])}>+ Add finish</button>
            </Field>
            <Field label="3D model link (.glb)"><input className={inputClass} value={f.model3d_url} onChange={(e) => set("model3d_url", e.target.value)} placeholder="https://…/model.glb" /></Field>
            <Field label="Title over the viewer"><input className={inputClass} value={f.details.modelTitle} onChange={(e) => setD("modelTitle", e.target.value)} /></Field>
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-300">Quick facts over the viewer</p>
              <div className="space-y-2">
                {f.details.specBadges.map((s, i) => (
                  <div key={i} className="flex gap-2">
                    <input className={inputClass} placeholder="Label (Scale)" value={s.label} onChange={(e) => updateList<{ label: string }>("specBadges", i, { label: e.target.value })} />
                    <input className={inputClass} placeholder="Value (1:6 resin)" value={s.value} onChange={(e) => updateList<{ value: string }>("specBadges", i, { value: e.target.value })} />
                    <button type="button" aria-label="Remove" onClick={() => removeAt("specBadges", i)} className="px-1 text-neutral-500 hover:text-white"><X size={16} /></button>
                  </div>
                ))}
              </div>
              {f.details.specBadges.length < 4 && (
                <button type="button" onClick={() => setD("specBadges", [...f.details.specBadges, { label: "", value: "" }])} className="mt-2 inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"><Plus size={13} /> Add a fact</button>
              )}
            </div>
          </Section>

          <Section title="3. Product Story & Features" hint="The detail section below the 3D viewer.">
            {visibility("story")}
            <Field label="Section heading"><input className={inputClass} value={f.details.introHeading} onChange={(e) => setD("introHeading", e.target.value)} /></Field>
            <Field label="Introduction"><textarea className={inputClass} rows={3} value={f.details.intro} onChange={(e) => setD("intro", e.target.value)} /></Field>
            <ImageField label="Right-side image" hint="Defaults to gallery photo 2, then photo 1." value={f.details.storyImage ?? ""} onChange={v => setD("storyImage", v)} />
            {featureFields("features")}
          </Section>

          <Section title="4. Additional Product Details">
            {visibility("additional")}
            <ImageField label="Left-side image" hint="Defaults to gallery photo 3, then photo 1." value={f.details.additionalImage ?? ""} onChange={v => setD("additionalImage", v)} />
            {featureFields("additionalFeatures")}
          </Section>

          <Section title="5. Product Image Gallery" hint="The first photo is large. Add captions below each photo.">
            {visibility("gallery")}
            {f.details.gallery.map((g, i) => (
              <div key={i} className="rounded-xl border border-white/10 p-3">
                <ImageField label={`Photo ${i + 1}`} value={g.src} onChange={(v) => updateList<{ src: string }>("gallery", i, { src: v })} />
                <div className="mt-2 flex gap-2">
                  <input className={inputClass} placeholder="Caption" value={g.caption} onChange={(e) => updateList<{ caption: string }>("gallery", i, { caption: e.target.value })} />
                  <button type="button" aria-label="Remove photo" onClick={() => removeAt("gallery", i)} className="px-1 text-neutral-500 hover:text-white"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => setD("gallery", [...f.details.gallery, { src: "", caption: "" }])} className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"><Plus size={13} /> Add a photo</button>
          </Section>

          <Section title="6. Purchase & Add to Cart">
            {visibility("order")}
            <Field label="Closing line"><input className={inputClass} value={f.details.closing} onChange={(e) => setD("closing", e.target.value)} /></Field>
            <Field label="Shipping note"><input className={inputClass} value={f.details.shippingNote} onChange={(e) => setD("shippingNote", e.target.value)} /></Field>
            <Field label="Small print under the button"><input className={inputClass} value={f.details.finePrint} onChange={(e) => setD("finePrint", e.target.value)} /></Field>
          </Section>
          <Section title="Footer">
            <Field label="Footer title"><input className={inputClass} value={f.details.footer} onChange={(e) => setD("footer", e.target.value)} /></Field>
          </Section>
          <Section title="Button and label text" hint="The small fixed words on the page. Change any of them.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Menu: first link"><input className={inputClass} value={f.details.navOverview} onChange={(e) => setD("navOverview", e.target.value)} /></Field>
              <Field label="Menu: 3D link"><input className={inputClass} value={f.details.navModel} onChange={(e) => setD("navModel", e.target.value)} /></Field>
              <Field label="Menu: story link"><input className={inputClass} value={f.details.navDetails} onChange={(e) => setD("navDetails", e.target.value)} /></Field>
              <Field label="Menu: gallery link"><input className={inputClass} value={f.details.navGallery} onChange={(e) => setD("navGallery", e.target.value)} /></Field>
              <Field label="Tag above the 3D viewer"><input className={inputClass} value={f.details.modelTag} onChange={(e) => setD("modelTag", e.target.value)} /></Field>
              <Field label="Hint beside the tag"><input className={inputClass} value={f.details.modelHint} onChange={(e) => setD("modelHint", e.target.value)} /></Field>
              <Field label="Hero button (to 3D viewer)"><input className={inputClass} value={f.details.exploreLabel} onChange={(e) => setD("exploreLabel", e.target.value)} /></Field>
              <Field label="Order button"><input className={inputClass} value={f.details.addToCartLabel} onChange={(e) => setD("addToCartLabel", e.target.value)} /></Field>
              <Field label="Button when out of stock"><input className={inputClass} value={f.details.outOfStockLabel} onChange={(e) => setD("outOfStockLabel", e.target.value)} /></Field>
              <Field label="Footer copyright line"><input className={inputClass} value={f.details.copyright} onChange={(e) => setD("copyright", e.target.value)} /></Field>
            </div>
          </Section>
        </div>

        {/* ── Live preview ── */}
        <aside className="lg:sticky lg:top-[150px] lg:h-[calc(100vh-170px)]">
          <div className="flex h-full flex-col gap-4">
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-400">Home page card</p>
              <div className="max-w-[260px]">{homeCard}</div>
            </div>
            <div className="flex min-h-[420px] flex-1 flex-col overflow-hidden rounded-2xl border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 bg-neutral-950 px-3 py-2">
                <p className="text-xs font-medium text-neutral-400">Live product page preview</p>
                <button type="button" onClick={() => setFullPreview(true)} className="text-xs text-red-400 hover:text-red-300">Open full size</button>
              </div>
              <div className="min-h-0 flex-1">
                {!fullPreview && (
                  <PagePreviewFrame>
                    <CollectibleProductPage product={previewProduct} preview />
                  </PagePreviewFrame>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Full-screen preview */}
      {fullPreview && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black">
          <CollectibleProductPage product={previewProduct} preview />
          <div className="fixed inset-x-0 bottom-0 z-[120] flex items-center justify-between gap-3 border-t border-white/15 bg-black/90 px-4 py-3 backdrop-blur">
            <span className="text-sm text-neutral-300">Preview — nothing here is saved until you press Save.</span>
            <button type="button" onClick={() => setFullPreview(false)} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Back to editing</button>
          </div>
        </div>
      )}
    </main>
  )
}
