import { paymentTerms } from "@/lib/payment"
import { getProductByHandle } from "@/lib/actions/products"
import { cache } from "react"
import { publicPage } from "@/lib/seo"
import { site } from "@/lib/site"
import { productImage } from "@/lib/product-image"
import type { Product } from "@/lib/db"
import AddToCartButton from "@/components/AddToCartButton"
import ProductShowcasePage from "@/components/showcase/ProductShowcasePage"
import CollectibleProductPage from "@/components/collectible/CollectibleProductPage"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ShieldCheck, Truck, RotateCcw } from "lucide-react"

const loadProduct = cache(getProductByHandle)
const photo = (p: Product) => {
  const image = productImage(p.thumbnail)
  return image.startsWith("/") || /^https?:\/\//i.test(image) ? image : "/mayhem-labo.png"
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }) {
  const product = await loadProduct((await params).handle)
  if (!product) return { title: "Product unavailable | Mayhem Labo", robots: { index: false } }
  return publicPage("/product/" + product.handle, product.title + " | Mayhem Labo",
    product.description?.slice(0, 160) || product.title, photo(product))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await loadProduct(handle)

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900">Product not found</h1>
        <p className="mt-2 text-neutral-500">The product you are looking for does not exist.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 bg-neutral-900 text-white text-sm rounded-full hover:bg-neutral-800 transition"
        >
          <ArrowLeft size={16} /> Back to Store
        </Link>
      </div>
    )
  }

  const url = site + "/product/" + product.handle
  const schema = {
    "@context": "https://schema.org", "@type": "Product", url,
    name: product.title, description: product.description, image: new URL(photo(product), site).href,
    offers: { "@type": "Offer", url, priceCurrency: "PKR", price: Number(product.price),
      availability: "https://schema.org/" + (product.in_stock === false ? "OutOfStock" : "InStock") },
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <ProductContent product={product} />
  </>
}

function ProductContent({ product }: { product: Product }) {
  const COLLECTIBLE_HANDLES = ["wukong-action-figure", "dark-deku-bust", "chainsaw-man-statue"]
  // Products edited in the admin editor (product.details) use the data-driven page.
  if (product.details || COLLECTIBLE_HANDLES.includes(product.handle)) {
    return <CollectibleProductPage product={product} />
  }

  // If this product has rich showcase features (3D model / video), render the rich showcase.
  const SHOWCASE_HANDLES = ["galaxy-a27-5g"]
  if (product.model3d_url || product.video_url || SHOWCASE_HANDLES.includes(product.handle)) {
    return <ProductShowcasePage product={product} />
  }

  const formattedPrice = `Rs. ${Number(product.price).toLocaleString()}`

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition mb-8"
      >
        <ArrowLeft size={16} /> Back to all products
      </Link>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Product Image */}
        <div className="aspect-square bg-neutral-100 rounded-3xl overflow-hidden relative border border-neutral-200 shadow-sm">
          <Image
            src={product.thumbnail || "/placeholder.png"}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          {product.category && (
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              {product.category}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mt-2">
            {product.title}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-neutral-900">{formattedPrice}</span>
            <span className="text-xs text-neutral-500 font-medium bg-neutral-100 px-2.5 py-1 rounded-full">
              Bank transfer
            </span>
          </div>

          <div className="mt-6 border-t border-b border-neutral-200 py-6">
            <h3 className="text-sm font-medium text-neutral-900 mb-2">Description</h3>
            <p className="text-neutral-600 leading-relaxed text-sm">{product.description}</p>
          </div>

          <div className="mt-2">
            <AddToCartButton product={product} />
          </div>

          {/* Value Props */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-neutral-100 text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-neutral-800 shrink-0" />
              <span>Fast Express Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-neutral-800 shrink-0" />
              <span>{paymentTerms}</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={18} className="text-neutral-800 shrink-0" />
              <span>7-Day Return Policy</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
