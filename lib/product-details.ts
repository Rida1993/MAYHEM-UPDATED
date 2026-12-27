// Shared (client + server safe) model for the editable product detail page.
import { deliveryNote } from "./payment"

// No database imports here so client components can use it freely.

export type ProductTheme = "wukong" | "mha" | "csm"

export type PageLabels = {
  navOverview: string
  navModel: string
  navStory: string
  navGallery: string
  modelTag: string
  modelHint: string
  exploreButton: string
  addToCart: string
  outOfStock: string
  copyright: string
}

export const DEFAULT_LABELS: PageLabels = {
  navOverview: "Overview",
  navModel: "3D View",
  navStory: "Artistry",
  navGallery: "Gallery",
  modelTag: "360° INTERACTIVE 3D VIEWPORT",
  modelHint: "Drag to rotate 360° · Scroll to zoom",
  exploreButton: "Explore 3D Model",
  addToCart: "Add To Cart",
  outOfStock: "Out of stock",
  copyright: "© 2026 MAYHEM Collectibles. All rights reserved.",
}

export type PageSection = "hero" | "model" | "story" | "additional" | "gallery" | "order"

export type ProductDetails = {
  hidden?: Partial<Record<PageSection, boolean>>
  storyImage?: string
  additionalImage?: string
  additionalFeatures?: { title: string; text: string }[]
  labels: PageLabels
  theme: ProductTheme
  eyebrow: string
  heading: string
  edition: string
  quote: string
  artworkOnly?: boolean
  heroImage: string
  modelTitle: string
  specBadges: { label: string; value: string }[]
  introHeading: string
  intro: string
  features: { title: string; text: string }[]
  gallery: { src: string; caption: string }[]
  closing: string
  shippingNote: string
  finePrint: string
  footer: string
  navOverview: string
  navModel: string
  navDetails: string
  navGallery: string
  modelTag: string
  modelHint: string
  exploreLabel: string
  addToCartLabel: string
  outOfStockLabel: string
  copyright: string
}

export const THEME_OPTIONS: { value: ProductTheme; label: string; swatch: string; note: string }[] = [
  { value: "wukong", label: "Bronze & gold", swatch: "#c99a45", note: "Serif headings, warm gold accent" },
  { value: "mha", label: "Teal & yellow", swatch: "#00e5d5", note: "Bold italic headings, teal accent" },
  { value: "csm", label: "Blood orange", swatch: "#ff5a16", note: "Impact headings, orange-red accent" },
]

const SHARED = {
  labels: DEFAULT_LABELS,
  introHeading: "A Masterpiece Unique to You",
  shippingNote: deliveryNote,
  finePrint: "Limited Edition · Hand-Numbered Certificate Included · Handcrafted to Order",
  navOverview: "Overview",
  navModel: "3D View",
  navDetails: "Artistry",
  navGallery: "Gallery",
  modelTag: "360° INTERACTIVE 3D VIEWPORT",
  modelHint: "Drag to rotate 360° · Scroll to zoom",
  exploreLabel: "Explore 3D Model",
  addToCartLabel: "Add To Cart",
  outOfStockLabel: "Out of stock",
  copyright: "© 2026 MAYHEM Collectibles. All rights reserved.",
}

const LEGACY: Record<string, ProductDetails> = {
  "wukong-action-figure": {
    ...SHARED,
    theme: "wukong",
    eyebrow: "BLACK MYTH",
    heading: "WUKONG",
    edition: "ACTION FIGURE",
    quote: "Everything you've heard about him is true. The legends, the power... and the havoc.",
    heroImage: "/wukong/Wukong-Hero-3.png",
    modelTitle: "AWAKENING THE DESTINED ONE",
    specBadges: [
      { label: "SCALE", value: "1:6 Resin Bust" },
      { label: "EDITION", value: "Destined One" },
      { label: "FINISH", value: "Hand-Painted Gold" },
    ],
    intro:
      "Unlike mass-produced collectibles, every unit is individually hand-painted by our master artisans. No two statues are identical, ensuring your piece of the myth is truly one-of-a-kind.",
    features: [
      { title: "Bespoke Artistry", text: "Layered techniques simulate realistic wear on the Golden Armor and the subtle sheen of the Great Sage's fur." },
      { title: "Hyper-Realistic Detail", text: "From the metallic glint of the Ruyi Jingu Bang to the weathered fabric of his battle-worn robes, the hand-applied finish provides a level of grit and depth machines cannot replicate." },
      { title: "The Gaze of the Legend", text: "Meticulously detailed facial features capture Wukong's piercing expression and ancient wisdom." },
      { title: "Limited Edition", text: "More than a product—it is a unique artifact crafted specifically for your personal treasury." },
    ],
    gallery: [
      { src: "/wukong/Wukong-Hero-3.png", caption: "CINEMATIC SHOT" },
      { src: "/wukong/Wukong-Gallery-01.png", caption: "GOLDEN ARMOR DETAIL" },
      { src: "/wukong/Wukong-Gallery-02.png", caption: "RUYI JINGU BANG" },
    ],
    closing: "Claim your piece of the myth. Your journey begins here.",
    footer: "BLACK MYTH: WUKONG — DESTINED ONE ACTION FIGURE",
  },
  "dark-deku-bust": {
    ...SHARED,
    theme: "mha",
    eyebrow: "DEKU · MY HERO ACADEMIA",
    heading: "MY HERO",
    edition: "僕のヒーローアカデミア · ACTION FIGURE",
    quote: "The boy who dreamed of being a hero has become the shield that stands between the world and the abyss.",
    heroImage: "/mha/MHA-Hero-2.png",
    modelTitle: "MANIFESTING ONE FOR ALL",
    specBadges: [
      { label: "SCALE", value: "1:6 Resin Bust" },
      { label: "CHARACTER", value: "Izuku Midoriya" },
      { label: "ARC", value: "Dark Hero / Vigilante" },
    ],
    intro:
      "Individually hand-painted by master artisans, no two statues are identical—ensuring your collection holds a truly one-of-a-kind Dark Hero.",
    features: [
      { title: "Vigilante Aesthetic", text: "Hand-detailed weathering on the tattered cowl and Gran Torino's mud-stained scarf." },
      { title: "Quirk Manifestation", text: "Vibrant highlights capture the ethereal, dark energy of Blackwhip coiling around the torso." },
      { title: "The Piercing Gaze", text: "Meticulous facial detailing reveals Deku's exhaustion and resolve beneath his cracked mask." },
      { title: "Bespoke Battle Damage", text: "Scorched fabrics and gritty mid-gauntlets provide a raw realism machines cannot replicate." },
    ],
    gallery: [
      { src: "/mha/MHA-Hero-2.png", caption: "CINEMATIC BANNER" },
      { src: "/mha/MHA-Gallery-01.png", caption: "FRONT DETAIL" },
      { src: "/mha/MHA-Gallery-02.png", caption: "REAR BATTLE WEAR" },
    ],
    closing: "Go Beyond. Alone, if you must.",
    footer: "MY HERO ACADEMIA — DARK HERO BUST",
  },
  "chainsaw-man-statue": {
    ...SHARED,
    theme: "csm",
    eyebrow: "DEVIL HUNTER",
    heading: "CHAINSAW MAN",
    edition: "ACTION FIGURE",
    quote: "If you're gonna get in our way... then die!",
    heroImage: "/csm/ChainsawMan-Hero.png",
    modelTitle: "REVVING UP THE CHAINSAW DEVIL",
    specBadges: [
      { label: "SCALE", value: "1:6 Cold-Cast Resin" },
      { label: "EDITION", value: "Blood Devil Hunter" },
      { label: "FINISH", value: "Hand-Painted Splatter" },
    ],
    intro: "Individually hand-painted, every unit is a one-of-a-kind tribute to the Chainsaw Devil.",
    features: [
      { title: "The Chainsaw Unleashed", text: "Brutally precise sculpt of Denji's head and arm blades." },
      { title: "Visceral Textures", text: "Tattered uniform with hand-applied, multi-toned blood splatter." },
      { title: "Manga Aesthetic", text: "High-contrast paintwork replicating the series' raw energy." },
      { title: "The Pile of Carnage", text: "Detailed base featuring defeated devils in gore-strewn clarity." },
    ],
    gallery: [
      { src: "/csm/ChainsawMan-Hero.png", caption: "DEVIL HUNTER" },
      { src: "/csm/Gallery 01.png", caption: "CHAINSAW DETAIL" },
      { src: "/csm/Gallery 02.png", caption: "PILE OF CARNAGE" },
    ],
    closing: "Start the engine. Claim your prey.",
    footer: "CHAINSAW MAN — OFFICIAL LIMITED EDITION ACTION FIGURE",
  },
}

type ProductLike = {
  handle: string
  title: string
  category?: string
  thumbnail: string
  details?: ProductDetails | null
}

/** A starter page for a brand-new product, built from its basic fields. */
export function blankDetails(p?: Partial<ProductLike>): ProductDetails {
  const title = p?.title?.trim() || "Product name"
  return {
    ...SHARED,
    theme: "wukong",
    eyebrow: (p?.category || "MAYHEM LABO").toUpperCase(),
    heading: title.toUpperCase(),
    edition: "LIMITED EDITION",
    quote: "",
    artworkOnly: !p,
    heroImage: p?.thumbnail || "",
    modelTitle: "360° VIEW",
    specBadges: [
      { label: "SCALE", value: "" },
      { label: "MATERIAL", value: "" },
      { label: "FINISH", value: "" },
    ],
    intro: "",
    features: [{ title: "", text: "" }],
    additionalFeatures: [{ title: "", text: "" }],
    gallery: p?.thumbnail ? [{ src: p.thumbnail, caption: "FRONT VIEW" }] : [],
    closing: "Make it yours.",
    footer: title.toUpperCase(),
  }
}

/** The details the page renders: saved details win, then built-in designs, then a generic page. */
export function resolveDetails(product: ProductLike): ProductDetails {
  const base = blankDetails(product)
  const saved = product.details ?? LEGACY[product.handle]
  if (!saved) return base
  const details = { ...base, ...saved, labels: { ...DEFAULT_LABELS, ...saved.labels } }
  // Older product records can contain the previous default.
  if (details.shippingNote?.trim().toUpperCase() === "FREE EXPRESS SHIPPING ACROSS PAKISTAN") {
    details.shippingNote = deliveryNote
  }
  if (!saved.additionalFeatures) {
    // Older pages used the first two populated features for the story.
    const rows = saved.features.filter(f => f.title.trim() || f.text.trim())
    details.features = rows.slice(0, 2)
    details.additionalFeatures = rows.slice(2)
  }
  return details
}

/** Details used to pre-fill the editor for an existing product. */
export function editorDetails(product: ProductLike): ProductDetails {
  return resolveDetails(product)
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
}
