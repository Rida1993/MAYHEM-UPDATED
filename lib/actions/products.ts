"use server"

import { requireAdmin } from "../auth"
import { ModelStorageError, uploadModel } from "../model-storage"

import { revalidatePath } from "next/cache"
import { getDbPool, initDb, INITIAL_PRODUCTS, Product } from "@/lib/db"
import type { ProductDetails } from "@/lib/product-details"

async function fetchFromDbWithTimeout<T>(fn: () => Promise<T>, timeoutMs: number = 10000): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      fn(),
      new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), timeoutMs) }),
    ])
  } finally {
    clearTimeout(timer)
  }
}

export async function getCatalog(): Promise<{ products: Product[]; offline: boolean }> {
  try {
    const dbResult = await fetchFromDbWithTimeout(async () => {
      const db = getDbPool()
      const res = await db.query(
        `SELECT id, title, handle, description, price::float, thumbnail, category, in_stock, model3d_url, video_url, colors, highlights, specs 
         FROM store_products 
         ORDER BY created_at ASC`
      )
      return res.rows as Product[]
    })

    if (dbResult) {
      return { products: dbResult, offline: false }
    }
  } catch (error) {
    console.error("Error fetching products from DB, using fallback:", error)
  }

  return { products: INITIAL_PRODUCTS, offline: true }
}

export async function getProducts(): Promise<Product[]> {
  return (await getCatalog()).products
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  try {
    const dbResult = await fetchFromDbWithTimeout(async () => {
      const db = getDbPool()
      const res = await db.query(
        `SELECT id, title, handle, description, price::float, thumbnail, category, in_stock, model3d_url, video_url, colors, highlights, specs, details 
         FROM store_products 
         WHERE handle = $1 
         LIMIT 1`,
        [handle]
      )
      if (res.rows.length === 0) return null
      return res.rows[0] as Product
    })

    if (dbResult) return dbResult
  } catch (error) {
    console.error(`Error fetching product ${handle} from DB, using fallback:`, error)
  }

  const fallback = INITIAL_PRODUCTS.find((p) => p.handle === handle)
  return fallback || null
}


export type SaveProductInput = {
  id?: string
  title: string
  handle: string
  description: string
  price: number
  thumbnail: string
  category: string
  in_stock: boolean
  model3d_url: string
  colors?: Product["colors"]
  details: ProductDetails
}

export type SaveProductResult = { success: boolean; error?: string; handle?: string; modelUrl?: string }

const MAX_PAYLOAD_BYTES = 12 * 1024 * 1024

export async function saveProduct(input: SaveProductInput, upload?: FormData): Promise<SaveProductResult> {
  await requireAdmin()
  const title = input.title?.trim()
  const handle = input.handle?.trim().toLowerCase()
  const price = Number(input.price)

  if (!title) return { success: false, error: "Enter a product name." }
  if (!handle || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(handle)) {
    return { success: false, error: "The page address can only use lowercase letters, numbers and hyphens." }
  }
  if (!Number.isFinite(price) || price <= 0) return { success: false, error: "Enter a price greater than 0." }
  if (!input.thumbnail?.trim()) return { success: false, error: "Add a card image for the home page." }
  if (!input.description?.trim()) return { success: false, error: "Enter a short description." }
  if (JSON.stringify(input).length > MAX_PAYLOAD_BYTES) {
    return { success: false, error: "The page content is too large. Use image links instead of uploads for some images." }
  }

  let uploaded: Awaited<ReturnType<typeof uploadModel>> | undefined
  try {
    await initDb()
    const db = getDbPool()
    const colors = input.colors ?? []
    if (colors.some(c => !c.name.trim() || c.name.trim() === "Original" || !/^#[a-f0-9]{6}$/i.test(c.hex)) || new Set(colors.map(c => c.name.trim())).size !== colors.length) {
      return { success: false, error: "Give each finish a unique name and a valid color. Original is reserved." }
    }
    let modelUrl = input.model3d_url?.trim() || ""
    const file = upload?.get("model")
    if (file) {
      if (typeof file === "string" || !/\.glb$/i.test(file.name) || file.size > 25 * 1024 * 1024) {
        return { success: false, error: "Choose a .glb file up to 25 MB." }
      }
      const data = Buffer.from(await file.arrayBuffer())
      if (data.length < 20 || data.toString("ascii", 0, 4) !== "glTF" || data.readUInt32LE(4) !== 2 || data.readUInt32LE(8) !== data.length) {
        return { success: false, error: "Choose a valid GLB 2.0 model." }
      }
      try {
        uploaded = await uploadModel(handle, data)
        modelUrl = uploaded.url
      } catch (error) {
        return { success: false, error: error instanceof ModelStorageError ? error.message : "Could not reach Supabase Storage. Check the server configuration and retry." }
      }
    }
    const values = [
      title,
      handle,
      input.description.trim(),
      price,
      input.thumbnail.trim(),
      input.category?.trim() || null,
      input.in_stock,
      modelUrl || null,
      JSON.stringify(input.details),
      JSON.stringify(colors),
    ]

    if (input.id && /^[0-9a-f-]{36}$/i.test(input.id)) {
      const res = await db.query(
        `UPDATE store_products
         SET title=$1, handle=$2, description=$3, price=$4, thumbnail=$5, category=$6,
             in_stock=$7, model3d_url=$8, details=$9, colors=$10,
             model_data=CASE WHEN model3d_url=$8 THEN model_data ELSE NULL END
         WHERE id=$11`,
        [...values, input.id]
      )
      if (res.rowCount === 0) {
        await uploaded?.discard()
        return { success: false, error: "This product no longer exists." }
      }
    } else {
      await db.query(
        `INSERT INTO store_products (title, handle, description, price, thumbnail, category, in_stock, model3d_url, details, colors)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         ON CONFLICT (handle) DO UPDATE SET
           title=EXCLUDED.title, description=EXCLUDED.description, price=EXCLUDED.price,
           thumbnail=EXCLUDED.thumbnail, category=EXCLUDED.category, in_stock=EXCLUDED.in_stock,
           model3d_url=EXCLUDED.model3d_url, details=EXCLUDED.details, colors=EXCLUDED.colors,
           model_data=CASE WHEN store_products.model3d_url=EXCLUDED.model3d_url THEN store_products.model_data ELSE NULL END`,
        values
      )
    }

    uploaded = undefined
    revalidatePath("/")
    revalidatePath("/gallery")
    revalidatePath("/admin/products")
    revalidatePath(`/product/${handle}`)
    return { success: true, handle, modelUrl }
  } catch (error) {
    // Only discard on a confirmed database rejection, never an uncertain network timeout.
    if (uploaded && error instanceof Error && "severity" in error && error.severity === "ERROR") {
      await uploaded.discard()
    }
    const message = error instanceof Error ? error.message : String(error)
    console.error("saveProduct failed:", message)
    if (message.includes("store_products_handle_key") || message.includes("duplicate key")) {
      return { success: false, error: "Another product already uses that page address." }
    }
    return { success: false, error: "Could not save to the database. Check the connection and try again." }
  }
}
