import { getProducts } from "@/lib/actions/products"
import { productImage } from "@/lib/product-image"
import Gallery from "./Gallery"
import { ProductCards } from "@/components/ProductGrid"
import Embers from "@/components/home/Embers"

import { publicPage } from "@/lib/seo"

export const metadata = publicPage("/gallery", "3D Collectibles & Action Figure Gallery | Mayhem Labo",
  "Browse Mayhem Labo’s full collection, compare prices in PKR and explore individual figures in interactive 3D.")
export const dynamic = "force-dynamic"

export default async function GalleryPage() {
  const products = await getProducts()
  if (!products.length) return <main className="p-24 text-center">No products available yet.</main>

  const items = products.map(({ handle, title, price, thumbnail, category }) => ({
    handle, title, category, image: productImage(thumbnail),
    price: "Rs. " + Number(price).toLocaleString("en-US"),
  }))

  return (
    <main className="bg-[#040303]">
      <Gallery items={items} />
      <section id="products" aria-labelledby="all-products" className="relative scroll-mt-24 bg-gradient-to-b from-transparent via-[#240605] to-transparent">
        <Embers />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-10">
          <div className="mb-9 flex items-center gap-5">
            <h2 id="all-products" className="text-3xl font-bold tracking-tight sm:text-4xl">All products</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-red-600 to-red-950" />
            <span className="text-sm text-neutral-300">{products.length} {products.length === 1 ? "item" : "items"}</span>
          </div>
          <ProductCards products={products} />
        </div>
      </section>
    </main>
  )
}
