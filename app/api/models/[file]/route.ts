import { getDbPool } from "@/lib/db"

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  if (!/^[a-f0-9-]{36}\.glb$/.test(file)) return new Response(null, { status: 404 })
  const { rows } = await getDbPool().query(
    "SELECT model_data FROM store_products WHERE model3d_url=$1 AND model_data IS NOT NULL LIMIT 1",
    ["/api/models/" + file]
  )
  if (!rows.length) return new Response(null, { status: 404 })
  return new Response(rows[0].model_data, {
    headers: { "Content-Type": "model/gltf-binary", "Cache-Control": "public, max-age=31536000, immutable" },
  })
}
