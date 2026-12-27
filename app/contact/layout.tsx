import { publicPage } from "@/lib/seo"

export const metadata = publicPage("/contact", "Contact Mayhem Labo | Karachi, Pakistan", "Contact our Karachi studio about your order, a custom print or a collectible. Find our email, location and business hours.")

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
