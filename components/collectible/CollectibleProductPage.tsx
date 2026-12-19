"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ShoppingBag } from "lucide-react"
import { Product } from "@/lib/db"
import { useCart } from "@/lib/cart-context"
import { resolveDetails } from "@/lib/product-details"
import ModelViewer3D from "@/components/showcase/ModelViewer3D"
import styles from "./collectible.module.css"

type Props = {
  product: Product
  /** Used by the admin editor: disables cart/navigation and swaps the 3D viewer for a placeholder. */
  preview?: boolean
}

export default function CollectibleProductPage({ product, preview = false }: Props) {
  const d = resolveDetails(product)
  const { addItem } = useCart()
  const router = useRouter()

  const addToCart = () => {
    if (preview) return
    addItem({ productId: product.id, title: product.title, price: Number(product.price), thumbnail: product.thumbnail, handle: product.handle }, 1)
    router.push("/cart")
  }

  // In preview, anchor links must not move the real page.
  const anchor = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!preview) return
    e.preventDefault()
    const id = e.currentTarget.getAttribute("href")?.slice(1)
    if (id) e.currentTarget.closest("main")?.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const features = d.features.filter((f) => f.title.trim() || f.text.trim())
  const gallery = d.gallery.filter((g) => g.src)
  const rowImage = (i: number) => gallery[i]?.src ?? gallery[0]?.src
  const specBadges = d.specBadges.filter((s) => s.label.trim() || s.value.trim())
  const [finish, setFinish] = useState("")
  const color = product.colors?.find(c => c.name === finish)
  const hidden = d.hidden ?? {}
  const additional = (d.additionalFeatures ?? []).filter(f => f.title.trim() || f.text.trim())
  const hasModel = !hidden.model && Boolean(product.model3d_url)
  const hasStory = !hidden.story && Boolean(d.intro.trim() || features.length || d.storyImage)
  const hasAdditional = !hidden.additional && Boolean(additional.length || d.additionalImage)
  const hasGallery = !hidden.gallery && gallery.length > 0
  const galleryClass =
    gallery.length === 1 ? styles.gallery1 : gallery.length === 2 ? styles.gallery2 : gallery.length > 3 ? styles.galleryMany : ""
  const artworkOnly = d.artworkOnly && !hidden.hero
  const heroSrc = d.heroImage || product.thumbnail

  return (
    <main className={`${styles.page} ${styles[d.theme]}`}>
      <header className={artworkOnly ? styles.artworkNav : styles.nav}>
        <nav>
          {!hidden.hero && <a href="#hero" onClick={anchor}>{d.navOverview}</a>}
          {hasModel && <a href="#model" onClick={anchor}>{d.navModel}</a>}
          {(hasStory || hasAdditional) && <a href="#details" onClick={anchor}>{d.navDetails}</a>}
          {hasGallery && <a href="#gallery" onClick={anchor}>{d.navGallery}</a>}
        </nav>
      </header>

      {artworkOnly && (
        <section id="hero" className={styles.artwork}>
          <h1 className="sr-only">{product.title}</h1>
          {heroSrc && <img src={heroSrc} alt={product.title} />}
          {hasModel && (
            <a href="#model" onClick={anchor} className={styles.explore}>
              {d.exploreLabel} <span aria-hidden>&darr;</span>
            </a>
          )}
        </section>
      )}

      {!hidden.hero && !artworkOnly && <section id="hero" className={styles.hero}>
        {heroSrc && <img src={heroSrc} alt={product.title} className={styles.heroImage} />}
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          {d.eyebrow && <p className={styles.eyebrow}>{d.eyebrow}</p>}
          <h1>{d.heading}</h1>
          {d.edition && <span className={styles.edition}>{d.edition}</span>}
          {d.quote && <blockquote>“{d.quote}”</blockquote>}
          <p className={styles.description}>{product.description}</p>
          {hasModel && <a href="#model" onClick={anchor} className={styles.explore}>{d.exploreLabel} <span>↓</span></a>}
        </div>
      </section>}

      {hasModel && (
        <section id="model" className={styles.modelSection}>
          <div className={styles.modelHeading}><span><i /> {d.modelTag}</span><p>{d.modelHint}</p></div>
          <div className={styles.modelFrame}>
            <div className={styles.modelTitle}>{d.modelTitle}</div>
            {preview ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#777", fontSize: 12, letterSpacing: ".12em" }}>
                3D VIEWER LOADS HERE ON THE LIVE PAGE
              </div>
            ) : (
              <ModelViewer3D key={product.model3d_url} tint={color?.hex} modelUrl={product.model3d_url} selectedColorHex={color?.hex} selectedColorName={color?.name ?? "Original"} colors={product.colors?.length ? [{ name: "Original", hex: "#ffffff" }, ...product.colors] : []} onColorSelect={setFinish} />
            )}
            {specBadges.length > 0 && (
              <div className={styles.specOverlay}>{specBadges.map((s, i) => <div key={i}><small>{s.label}</small><strong>{s.value}</strong></div>)}</div>
            )}
          </div>
        </section>
      )}

      {(hasStory || hasAdditional) && (
        <section id="details" className={styles.details}>
          {hasStory && <>
          {d.introHeading && <h2>{d.introHeading}</h2>}
          <div className={styles.featureRow}>
            <div className={styles.featureCopy}>
              {d.intro && <p className={styles.intro}>{d.intro}</p>}
              {features.map((f, i) => <p key={i}>{f.title && <strong>{f.title}: </strong>}{f.text}</p>)}
            </div>
            {(d.storyImage || rowImage(1)) && <figure><img src={(d.storyImage || rowImage(1))} alt={`${d.heading} front detail`} /></figure>}
          </div>
          </>}
          {hasAdditional && (
            <div className={`${styles.featureRow} ${styles.reverse}`}>
              {(d.additionalImage || rowImage(2)) && <figure><img src={(d.additionalImage || rowImage(2))} alt={`${d.heading} rear detail`} /></figure>}
              <div className={styles.featureCopy}>{additional.map((f, i) => <p key={i}>{f.title && <strong>{f.title}: </strong>}{f.text}</p>)}</div>
            </div>
          )}
        </section>
      )}

      {hasGallery && (
        <section id="gallery" className={`${styles.gallery} ${galleryClass}`}>
          {gallery.map((g, i) => (
            <figure key={i}><img src={g.src} alt={g.caption || product.title} />{g.caption && <figcaption>{g.caption}</figcaption>}</figure>
          ))}
        </section>
      )}

      {!hidden.order && <section id="order" className={styles.order}>
        {d.closing && <h2>{d.closing}</h2>}
        <div className={styles.price}>Rs. {Number(product.price).toLocaleString()}</div>
        {d.shippingNote && <span className={styles.shipping}>{d.shippingNote}</span>}
        <button onClick={addToCart} disabled={product.in_stock === false} style={product.in_stock === false ? { opacity: 0.5, cursor: "not-allowed" } : undefined}>
          <ShoppingBag size={19} /> {product.in_stock === false ? d.outOfStockLabel : d.addToCartLabel}
        </button>
        {d.finePrint && <p>{d.finePrint}</p>}
      </section>}

      <footer className={styles.footer}><strong>{d.footer}</strong><span>{d.copyright}</span></footer>
    </main>
  )
}
