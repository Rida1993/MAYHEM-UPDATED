import { currentUser } from "@/lib/auth"
import { signOut } from "@/lib/actions/account"
import { redirect } from "next/navigation"

export default async function Account({searchParams}: {searchParams: Promise<{denied?: string}>}) {
  const user = await currentUser()
  if (!user) redirect("/login")
  return <main className="studio mx-auto max-w-lg px-6 py-20">
    <h1 className="text-4xl font-bold">My account</h1>
    <p className="my-5 break-all">{user.email}</p>
    {(await searchParams).denied && <p className="mb-5 text-red-400">This account has no admin access.</p>}
    <a href={user.is_admin ? "/admin" : "/custom-order"}>{user.is_admin ? "Open admin portal" : "Request a quote"}</a>
    <form action={signOut}><button className="submit mt-8">Log out</button></form>
  </main>
}
