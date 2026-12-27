import { currentUser } from "@/lib/auth"
import type { Metadata } from "next"
import "@fontsource-variable/jost"
import "./globals.css"
import { CartProvider } from "@/lib/cart-context"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "MAYHEM LABO — Where Ideas Take Shape",
  description: "Premier 3D Printed Collectibles, Custom Prototype Models, and High-Definition Resin Sculptures.",
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top" className="bg-black text-white antialiased selection:bg-red-500 selection:text-white">
        <CartProvider>
          <Navbar signedIn={Boolean(await currentUser())} />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
