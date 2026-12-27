import { Product } from "@/lib/db"
import ProductCard from "./ProductCard"

export function ProductCards({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <section id="products" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-20">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-xs uppercase font-bold tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
          Curated Showcase
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Masterpiece Collection
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          Handcrafted collectibles and flagship tech. 100% Cash on Delivery nationwide.
        </p>
      </div>
      {products.length === 0 ? (
        <div className="text-center py-12 text-neutral-400">No products found.</div>
      ) : (
        <ProductCards products={products} />
      )}
    </section>
  )
}
