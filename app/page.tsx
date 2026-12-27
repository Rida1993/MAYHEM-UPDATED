import { getProducts } from "@/lib/actions/products"
import PeachwebLandingExperience from "@/components/home/PeachwebLandingExperience"
import { publicPage } from "@/lib/seo"

export const metadata = publicPage("/", "Mayhem Labo | 3D Printed Collectibles & Custom Prints in Pakistan",
  "Explore hand-painted action figures, resin busts and custom 3D models made in Karachi. Order from Mayhem Labo with cash on delivery across Pakistan.")

export const dynamic = "force-dynamic"

export default async function Home() {
  const products = await getProducts()

  return (
    <main className="min-h-screen bg-black">
      <PeachwebLandingExperience products={products} />
    </main>
  )
}
