import { requireAdmin } from "@/lib/auth"
import Link from "next/link"
import { Pencil, Eye, Plus } from "lucide-react"
import { getCatalog } from "@/lib/actions/products"

export const dynamic = "force-dynamic"

export default async function AdminProductsPage() {
  await requireAdmin()
  const { products, offline } = await getCatalog()
  if (offline) return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">Catalog unavailable</h1>
      <p className="my-4">Could not load products from the database.</p>
      <a className="underline" href="/admin/products">Try again</a>
    </main>
  )

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product pages ({products.length})</h1>
          <p className="mt-1 text-sm text-neutral-400">Edit what each product page says and shows, or open it as customers see it.</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 text-sm font-bold">
          <Plus size={16} /> New product
        </Link>
      </div>

      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3 pr-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-900">
              <img src={p.thumbnail} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{p.title}</p>
              <p className="text-xs text-neutral-400">Rs. {Number(p.price).toLocaleString()} · /product/{p.handle}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/products/${p.handle}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
                <Pencil size={14} /> Edit page
              </Link>
              <Link href={`/product/${p.handle}`} target="_blank" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
                <Eye size={14} /> See page
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
