"use client"

import { useRouter } from "next/navigation"
import { ShoppingBag } from "lucide-react"
import { Product } from "@/lib/db"
import { useCart } from "@/lib/cart-context"
import ModelViewer3D from "@/components/showcase/ModelViewer3D"
import styles from "./collectible.module.css"

type Theme = "wukong" | "mha" | "csm"

const designs = {
  wukong: {
    eyebrow: "BLACK MYTH",
    title: "WUKONG",
    edition: "ACTION FIGURE",
    quote: "Everything you've heard about him is true. The legends, the power... and the havoc.",
    hero: "/wukong/Wukong-Hero-3.png",
    gallery: ["/wukong/Wukong-Hero-3.png", "/wukong/Wukong-Gallery-01.png", "/wukong/Wukong-Gallery-02.png"],
    labels: ["CINEMATIC SHOT", "GOLDEN ARMOR DETAIL", "RUYI JINGU BANG"],
    modelTitle: "AWAKENING THE DESTINED ONE",
    specs: [["SCALE", "1:6 Resin Bust"], ["EDITION", "Destined One"], ["FINISH", "Hand-Painted Gold"]],
    intro: "Unlike mass-produced collectibles, every unit is individually hand-painted by our master artisans. No two statues are identical, ensuring your piece of the myth is truly one-of-a-kind.",
    features: [
      ["Bespoke Artistry", "Layered techniques simulate realistic wear on the Golden Armor and the subtle sheen of the Great Sage's fur."],
      ["Hyper-Realistic Detail", "From the metallic glint of the Ruyi Jingu Bang to the weathered fabric of his battle-worn robes, the hand-applied finish provides a level of grit and depth machines cannot replicate."],
      ["The Gaze of the Legend", "Meticulously detailed facial features capture Wukong's piercing expression and ancient wisdom."],
      ["Limited Edition", "More than a product—it is a unique artifact crafted specifically for your personal treasury."],
    ],
    closing: "Claim your piece of the myth. Your journey begins here.",
    footer: "BLACK MYTH: WUKONG — DESTINED ONE ACTION FIGURE",
  },
  mha: {
    eyebrow: "DEKU · MY HERO ACADEMIA",
    title: "MY HERO",
    edition: "僕のヒーローアカデミア · ACTION FIGURE",
    quote: "The boy who dreamed of being a hero has become the shield that stands between the world and the abyss.",
    hero: "/mha/MHA-Hero-2.png",
    gallery: ["/mha/MHA-Hero-2.png", "/mha/MHA-Gallery-01.png", "/mha/MHA-Gallery-02.png"],
    labels: ["CINEMATIC BANNER", "FRONT DETAIL", "REAR BATTLE WEAR"],
    modelTitle: "MANIFESTING ONE FOR ALL",
    specs: [["SCALE", "1:6 Resin Bust"], ["CHARACTER", "Izuku Midoriya"], ["ARC", "Dark Hero / Vigilante"]],
    intro: "Individually hand-painted by master artisans, no two statues are identical—ensuring your collection holds a truly one-of-a-kind Dark Hero.",
    features: [
      ["Vigilante Aesthetic", "Hand-detailed weathering on the tattered cowl and Gran Torino's mud-stained scarf."],
      ["Quirk Manifestation", "Vibrant highlights capture the ethereal, dark energy of Blackwhip coiling around the torso."],
      ["The Piercing Gaze", "Meticulous facial detailing reveals Deku's exhaustion and resolve beneath his cracked mask."],
      ["Bespoke Battle Damage", "Scorched fabrics and gritty mid-gauntlets provide a raw realism machines cannot replicate."],
    ],
    closing: "Go Beyond. Alone, if you must.",
    footer: "MY HERO ACADEMIA — DARK HERO BUST",
  },
  csm: {
    eyebrow: "DEVIL HUNTER",
    title: "CHAINSAW MAN",
    edition: "ACTION FIGURE",
    quote: "If you're gonna get in our way... then die!",
    hero: "/csm/ChainsawMan-Hero.png",
    gallery: ["/csm/ChainsawMan-Hero.png", "/csm/Gallery 01.png", "/csm/Gallery 02.png"],
    labels: ["DEVIL HUNTER", "CHAINSAW DETAIL", "PILE OF CARNAGE"],
    modelTitle: "REVVING UP THE CHAINSAW DEVIL",
    specs: [["SCALE", "1:6 Cold-Cast Resin"], ["EDITION", "Blood Devil Hunter"], ["FINISH", "Hand-Painted Splatter"]],
    intro: "Individually hand-painted, every unit is a one-of-a-kind tribute to the Chainsaw Devil.",
    features: [
      ["The Chainsaw Unleashed", "Brutally precise sculpt of Denji's head and arm blades."],
      ["Visceral Textures", "Tattered uniform with hand-applied, multi-toned blood splatter."],
      ["Manga Aesthetic", "High-contrast paintwork replicating the series' raw energy."],
      ["The Pile of Carnage", "Detailed base featuring defeated devils in gore-strewn clarity."],
    ],
    closing: "Start the engine. Claim your prey.",
    footer: "CHAINSAW MAN — OFFICIAL LIMITED EDITION ACTION FIGURE",
  },
} as const

function themeFor(handle: string): Theme {
  if (handle === "dark-deku-bust") return "mha"
  if (handle === "chainsaw-man-statue") return "csm"
  return "wukong"
}

export default function CollectibleProductPage({ product }: { product: Product }) {
  const theme = themeFor(product.handle)
  const design = designs[theme]
  const { addItem } = useCart()
  const router = useRouter()
  const addToCart = () => {
    addItem({ productId: product.id, title: product.title, price: Number(product.price), thumbnail: product.thumbnail, handle: product.handle }, 1)
    router.push("/cart")
  }

  return (
    <main className={`${styles.page} ${styles[theme]}`}>
      <header className={styles.nav}>
        <nav><a href="#hero">Overview</a><a href="#model">3D View</a><a href="#details">Artistry</a><a href="#gallery">Gallery</a></nav>
      </header>

      <section id="hero" className={styles.hero}>
        <img src={design.hero} alt={product.title} className={styles.heroImage} />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{design.eyebrow}</p>
          <h1>{design.title}</h1>
          <span className={styles.edition}>{design.edition}</span>
          <blockquote>“{design.quote}”</blockquote>
          <p className={styles.description}>{product.description}</p>
          <a href="#model" className={styles.explore}>Explore 3D Model <span>↓</span></a>
        </div>
      </section>

      <section id="model" className={styles.modelSection}>
        <div className={styles.modelHeading}><span><i /> 360° INTERACTIVE 3D VIEWPORT</span><p>Drag to rotate 360° · Scroll to zoom</p></div>
        <div className={styles.modelFrame}>
          <div className={styles.modelTitle}>{design.modelTitle}</div>
          <ModelViewer3D modelUrl={product.model3d_url} selectedColorHex={product.colors?.[0]?.hex} selectedColorName={product.colors?.[0]?.name} colors={product.colors} />
          <div className={styles.specOverlay}>{design.specs.map(([key, value]) => <div key={key}><small>{key}</small><strong>{value}</strong></div>)}</div>
        </div>
      </section>

      <section id="details" className={styles.details}>
        <h2>A Masterpiece Unique to You</h2>
        <div className={styles.featureRow}>
          <div className={styles.featureCopy}><p className={styles.intro}>{design.intro}</p>{design.features.slice(0,2).map(([title, copy]) => <p key={title}><strong>{title}:</strong> {copy}</p>)}</div>
          <figure><img src={design.gallery[1]} alt={`${design.title} front detail`} /></figure>
        </div>
        <div className={`${styles.featureRow} ${styles.reverse}`}>
          <figure><img src={design.gallery[2]} alt={`${design.title} rear detail`} /></figure>
          <div className={styles.featureCopy}>{design.features.slice(2).map(([title, copy]) => <p key={title}><strong>{title}:</strong> {copy}</p>)}</div>
        </div>
      </section>

      <section id="gallery" className={styles.gallery}>{design.gallery.map((src, index) => <figure key={src}><img src={src} alt={design.labels[index]} /><figcaption>{design.labels[index]}</figcaption></figure>)}</section>

      <section id="order" className={styles.order}>
        <h2>{design.closing}</h2>
        <div className={styles.price}>Rs. {Number(product.price).toLocaleString()}</div>
        <span className={styles.shipping}>FREE EXPRESS SHIPPING ACROSS PAKISTAN</span>
        <button onClick={addToCart}><ShoppingBag size={19}/> Add To Cart</button>
        <p>Limited Edition · Hand-Numbered Certificate Included · Handcrafted to Order</p>
      </section>

      <footer className={styles.footer}><strong>{design.footer}</strong><span>© 2026 MAYHEM Collectibles. All rights reserved.</span></footer>
    </main>
  )
}
