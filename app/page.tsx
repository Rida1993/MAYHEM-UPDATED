import ContactPage from "./contact/page"
import { getProducts } from "@/lib/actions/products"
import PeachwebLandingExperience from "@/components/home/PeachwebLandingExperience"

export const dynamic = "force-dynamic"

export default async function Home() {
  const products = await getProducts()

  return (
    <main className="min-h-screen bg-black">
      <PeachwebLandingExperience products={products} />
      <ContactPage />
    </main>
  )
}
