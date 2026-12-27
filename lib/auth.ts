import { cache } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"
import { getDbPool } from "./db"

const derive = promisify(scrypt)
const hash = (value: string) => createHash("sha256").update(value).digest("hex")
const cookie = "mayhem_session"
const pendingCookie = "mayhem_admin_pending"

// Pending keys are outside the set of SHA-256 hex digests accepted by currentUser.
export async function startAdminCheck(id: string) {
  const token = randomBytes(32).toString("hex")
  await getDbPool().query(
    "INSERT INTO mayhem_private.sessions VALUES ($1,$2,now()+interval '5 minutes')",
    ["pending:" + hash(token), id])
  const jar = await cookies()
  jar.set(pendingCookie, token, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 300
  })
}

export async function consumeAdminCheck() {
  const jar = await cookies()
  const token = jar.get(pendingCookie)?.value
  if (!token) return null
  jar.delete(pendingCookie)
  const { rows } = await getDbPool().query(
    `DELETE FROM mayhem_private.sessions s USING mayhem_private.accounts a
     WHERE s.token_hash=$1 AND s.expires_at>now() AND s.account_id=a.id AND a.is_admin
     RETURNING s.account_id`, ["pending:" + hash(token)])
  return rows[0]?.account_id
}

export async function passwordHash(value: string, salt = randomBytes(16).toString("hex")) {
  const key = await derive(value, salt, 64) as Buffer
  return salt + "." + key.toString("hex")
}

export function matches(a: string, b: string) {
  return timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)))
}

export const currentUser = cache(async () => {
  const token = (await cookies()).get(cookie)?.value
  if (!token) return null
  const { rows } = await getDbPool().query<{ email: string; is_admin: boolean }>(
    `SELECT email, is_admin FROM mayhem_private.accounts a JOIN mayhem_private.sessions s
       ON s.account_id=a.id WHERE s.token_hash=$1 AND expires_at>now()`, [hash(token)])
  return rows[0] ?? null
})

export async function requireAdmin() {
  const user = await currentUser()
  if (!user) redirect("/login?admin=1")
  if (!user.is_admin) redirect("/account?denied=1")
}

export async function beginSession(id: string) {
  const token = randomBytes(32).toString("hex")
  await getDbPool().query("INSERT INTO mayhem_private.sessions VALUES ($1,$2,now()+interval '7 days')", [hash(token), id])
  const jar = await cookies()
  jar.set(cookie, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 604800
  })
}

export async function endSession() {
  const jar = await cookies()
  const token = jar.get(cookie)?.value
  if (token) await getDbPool().query("UPDATE mayhem_private.sessions SET expires_at=now() WHERE token_hash=$1", [hash(token)])
  jar.delete(cookie)
  jar.delete(pendingCookie)
}
