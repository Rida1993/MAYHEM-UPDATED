import { getOrders } from "@/lib/actions/orders"
import AdminOrdersTable from "@/components/AdminOrdersTable"
import { ShoppingBag, DollarSign, Clock, CheckCircle } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function AdminDashboardPage() {
  const orders = await getOrders()

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.total_amount), 0)

  const pendingCount = orders.filter((o) => o.status === "pending").length
  const deliveredCount = orders.filter((o) => o.status === "delivered").length

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Store Orders Management
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            View, track, and update Cash on Delivery customer orders in real-time.
          </p>
        </div>
        <a href="/admin/products" className="inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
          Edit product pages
        </a>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-5">
          <div className="flex items-center justify-between text-neutral-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Revenue</span>
            <DollarSign size={18} className="text-neutral-700" />
          </div>
          <p className="text-2xl font-bold text-neutral-900">Rs. {totalRevenue.toLocaleString()}</p>
        </div>

        <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-5">
          <div className="flex items-center justify-between text-neutral-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Orders</span>
            <ShoppingBag size={18} className="text-neutral-700" />
          </div>
          <p className="text-2xl font-bold text-neutral-900">{orders.length}</p>
        </div>

        <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-5">
          <div className="flex items-center justify-between text-amber-700 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Orders</span>
            <Clock size={18} className="text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-amber-900">{pendingCount}</p>
        </div>

        <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-5">
          <div className="flex items-center justify-between text-emerald-700 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Delivered</span>
            <CheckCircle size={18} className="text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-900">{deliveredCount}</p>
        </div>
      </div>

      {/* Orders Table */}
      <AdminOrdersTable initialOrders={orders} />
    </main>
  )
}
