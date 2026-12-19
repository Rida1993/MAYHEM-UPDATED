import Link from "next/link"
import { requireAdmin } from "@/lib/auth"
import { signOut } from "@/lib/actions/account"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin()
  return <>
    <nav className="mx-auto flex max-w-6xl flex-wrap gap-5 border-b border-white/10 px-6 py-5 text-sm">
      <Link href="/admin">Orders</Link>
      <Link href="/admin/products">Products</Link>
      <Link className="text-red-400" href="/admin/inbox">Quotes & messages</Link>
      <form className="ml-auto" action={signOut}><button>Log out</button></form>
    </nav>
    {children}
  </>
}
