"use server"

import { redirect } from "next/navigation"
import { beginSession, consumeAdminCheck, endSession, matches, passwordHash, startAdminCheck } from "../auth"
import { getDbPool } from "../db"

export async function authenticate(form: FormData) {
  const signup = form.get("mode") === "signup"
  const page = signup ? "/signup" : "/login"
  const email = String(form.get("email") || "").trim().toLowerCase()
  const password = String(form.get("password") || "")
  const code = String(form.get("invite") || "").trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || password.length < 10 || password.length > 128)
    redirect(page+"?error=fields")
  const invite = process.env.ADMIN_SIGNUP_CODE
  if (signup && code && (!invite || !matches(code, invite))) redirect(page+"?error=invite")
  let admin = false
  let error = ""
  try {
    const db = getDbPool()
    const { rows } = signup
      ? await db.query(`INSERT INTO mayhem_private.accounts(email,password_hash,is_admin)
          VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id,is_admin`,
          [email, await passwordHash(password), Boolean(code)])
      : await db.query("SELECT id,password_hash,is_admin FROM mayhem_private.accounts WHERE email=$1", [email])
    const user = rows[0]
    if (signup && !user) error = "exists"
    if (!signup) {
      const attempt = await passwordHash(password, user?.password_hash.split(".")[0])
      if (!user || !matches(attempt, user.password_hash)) error = "credentials"
    }
    if (!error) {
      admin = user.is_admin
      if (admin && !signup) {
        if (!invite) throw new Error("Missing admin code")
        await startAdminCheck(user.id)
      } else {
        await beginSession(user.id)
      }
    }
  } catch {
    error = "unavailable"
  }
  if (error) redirect(page + "?error=" + error)
  redirect(admin ? (signup ? "/admin" : "/login/verify") : "/account")
}

export async function verifyAdmin(form: FormData) {
  let verified = false
  try {
    const id = await consumeAdminCheck()
    const expected = process.env.ADMIN_SIGNUP_CODE
    if (id && expected && matches(String(form.get("code") || "").trim(), expected)) {
      await beginSession(id)
      verified = true
    }
  } catch {
    redirect("/login?admin=1&error=unavailable")
  }
  redirect(verified ? "/admin" : "/login?admin=1&error=verification")
}

export async function signOut() {
  await endSession()
  redirect("/")
}
