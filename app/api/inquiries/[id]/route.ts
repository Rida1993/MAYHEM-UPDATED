import { currentUser } from "@/lib/auth"
import { getDbPool } from "@/lib/db"

export async function GET(req:Request, {params}:{params:Promise<{id:string}>}) {
  if (!(await currentUser())?.is_admin) return new Response(null,{status:403})
  const {id} = await params
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response(null,{status:404})
  const picture = new URL(req.url).searchParams.get("file") === "finish"
  const {rows} = await getDbPool().query(picture
    ? "SELECT answers->>'Finishing reference' AS filename,finish_picture AS attachment FROM mayhem_private.inquiries WHERE id::text=$1"
    : "SELECT filename,attachment FROM mayhem_private.inquiries WHERE id::text=$1",[id])
  if (!rows[0]?.attachment) return new Response(null,{status:404})
  return new Response(rows[0].attachment,{headers:{
    "Content-Type":"application/octet-stream",
    "Content-Disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(rows[0].filename),
    "Cache-Control":"private, no-store",
    "X-Content-Type-Options":"nosniff"
  }})
}
