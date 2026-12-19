import { requireAdmin } from "@/lib/auth"
import ProductDetailEditor from "@/components/admin/ProductDetailEditor"
import { blankDetails } from "@/lib/product-details"

export default async function NewProductPage() {
  await requireAdmin()
  return (
    <ProductDetailEditor
      initial={{
        title: "",
        handle: "",
        price: "",
        category: "Collectibles",
        in_stock: true,
        description: "",
        thumbnail: "",
        model3d_url: "",
        details: blankDetails(),
      }}
    />
  )
}
