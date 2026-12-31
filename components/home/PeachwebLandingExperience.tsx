import ScrollVideoScroller from "./ScrollVideoScroller"
import ProductGrid from "@/components/ProductGrid"
import type { Product } from "@/lib/db"

export default function PeachwebLandingExperience({ products }: { products: Product[] }) {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black">
      <ScrollVideoScroller>
        <ProductGrid products={products} />
      </ScrollVideoScroller>
    </div>
  )
}
