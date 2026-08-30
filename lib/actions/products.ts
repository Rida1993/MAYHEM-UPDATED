"use server"

import { getDbPool, initDb, INITIAL_PRODUCTS, Product } from "@/lib/db"

async function fetchFromDbWithTimeout<T>(fn: () => Promise<T>, timeoutMs: number = 1500): Promise<T | null> {
  return Promise.race([
    fn(),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs)),
  ])
}

export async function getProducts(): Promise<Product[]> {
  try {
    const dbResult = await fetchFromDbWithTimeout(async () => {
      await initDb()
      const db = getDbPool()
      const res = await db.query(
        `SELECT id, title, handle, description, price::float, thumbnail, category, in_stock, model3d_url, video_url, colors, highlights, specs 
         FROM store_products 
         ORDER BY created_at ASC`
      )
      return res.rows as Product[]
    }, 1500)

    if (dbResult && dbResult.length > 0) {
      return dbResult
    }
  } catch (error) {
    console.error("Error fetching products from DB, using fallback:", error)
  }

  return INITIAL_PRODUCTS
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  try {
    const dbResult = await fetchFromDbWithTimeout(async () => {
      await initDb()
      const db = getDbPool()
      const res = await db.query(
        `SELECT id, title, handle, description, price::float, thumbnail, category, in_stock, model3d_url, video_url, colors, highlights, specs 
         FROM store_products 
         WHERE handle = $1 
         LIMIT 1`,
        [handle]
      )
      if (res.rows.length === 0) return null
      return res.rows[0] as Product
    }, 1500)

    if (dbResult) return dbResult
  } catch (error) {
    console.error(`Error fetching product ${handle} from DB, using fallback:`, error)
  }

  const fallback = INITIAL_PRODUCTS.find((p) => p.handle === handle)
  return fallback || null
}
