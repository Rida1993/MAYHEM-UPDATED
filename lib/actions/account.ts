"use server"

import { redirect } from "next/navigation"
import { beginSession, endSession, matches, passwordHash } from "../auth"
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
      await beginSession(user.id)
      admin = user.is_admin
    }
  } catch {
    error = "unavailable"
  }
  if (error) redirect(page + "?error=" + error)
  redirect(admin ? "/admin" : "/account")
}

export async function signOut() {
  await endSession()
  redirect("/")
}
