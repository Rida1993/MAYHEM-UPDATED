import type { MetadataRoute } from "next"
import { getCatalog } from "@/lib/actions/products"
import { site } from "@/lib/site"

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, offline } = await getCatalog()
  const paths = ["/", "/gallery", "/custom-order", "/contact"]
  if (!offline) paths.push(...products.map(p => "/product/" + encodeURIComponent(p.handle)))
  return paths.map(path => ({ url: site + path }))
}
