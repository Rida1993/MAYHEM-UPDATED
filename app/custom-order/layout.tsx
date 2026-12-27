import { publicPage } from "@/lib/seo"

export const metadata = publicPage("/custom-order", "Custom 3D Printing in Pakistan | Mayhem Labo", "Request a quote for custom 3D modeling, resin printing and hand-painted finishes. Upload a print file or share your design idea.")

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
