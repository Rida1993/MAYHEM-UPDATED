import { requireAdmin } from "@/lib/auth"
import Link from "next/link"
import { getProductByHandle } from "@/lib/actions/products"
import ProductDetailEditor from "@/components/admin/ProductDetailEditor"
import { editorDetails } from "@/lib/product-details"

export const dynamic = "force-dynamic"

export default async function EditProductPage({ params }: { params: Promise<{ handle: string }> }) {
  await requireAdmin()
  const { handle } = await params
  const product = await getProductByHandle(handle)

  if (!product) {
    return (
      <main className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <Link href="/admin/products" className="mt-6 inline-block rounded-full border border-white/15 px-5 py-2 text-sm hover:bg-white/10">Back to products</Link>
      </main>
    )
  }

  return (
    <ProductDetailEditor
      initial={{
        id: product.id,
        title: product.title,
        handle: product.handle,
        price: String(product.price),
        category: product.category ?? "",
        in_stock: product.in_stock ?? true,
        description: product.description,
        thumbnail: product.thumbnail,
        model3d_url: product.model3d_url ?? "",
        colors: product.colors,
        details: editorDetails(product),
      }}
    />
  )
}
