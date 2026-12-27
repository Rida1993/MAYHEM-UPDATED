import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { verifyAdmin } from "@/lib/actions/account"

export default async function VerifyAdminPage() {
  if (!(await cookies()).has("mayhem_admin_pending")) redirect("/login?admin=1")
  return <main className="studio mx-auto max-w-lg px-6 py-16">
    <p className="kicker">MAYHEM LABO</p>
    <h1 className="text-4xl font-black">Verify admin access</h1>
    <p className="my-5 text-neutral-400">Enter your admin code within five minutes to finish signing in.</p>
    <form action={verifyAdmin} className="space-y-5">
      <label>Admin code<input type="password" name="code" autoComplete="off" autoFocus required /></label>
      <button className="submit w-full">Verify and continue</button>
    </form>
    <a href="/login?admin=1" className="mt-6 inline-block text-sm text-red-400">Back to login</a>
  </main>
}
