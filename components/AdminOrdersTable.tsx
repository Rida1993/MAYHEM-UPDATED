"use client"

import { useState } from "react"
import { Order } from "@/lib/db"
import { updateOrderStatus } from "@/lib/actions/orders"
import { Clock, CheckCircle, Truck, PackageCheck, XCircle } from "lucide-react"

export default function AdminOrdersTable({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>("all")

  const handleStatusChange = async (
    orderId: string,
    newStatus: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  ) => {
    setUpdatingId(orderId)
    try {
      const res = await updateOrderStatus(orderId, newStatus)
      if (res.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        )
      } else {
        alert("Failed to update status: " + res.error)
      }
    } catch (e: any) {
      alert("Error: " + e.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <CheckCircle size={12} /> Confirmed
          </span>
        )
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <Truck size={12} /> Shipped
          </span>
        )
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <PackageCheck size={12} /> Delivered & Paid
          </span>
        )
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
            <XCircle size={12} /> Cancelled
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock size={12} /> Pending Confirmation
          </span>
        )
    }
  }

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {["all", "pending", "confirmed", "shipped", "delivered", "cancelled"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition ${
              filter === tab
                ? "bg-neutral-900 text-white shadow-sm"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            {tab} {tab === "all" ? `(${orders.length})` : `(${orders.filter((o) => o.status === tab).length})`}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-neutral-600">
            <thead className="bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-4">Order #</th>
                <th className="px-6 py-4">Customer & Contact</th>
                <th className="px-6 py-4">Delivery Address</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total (PKR)</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-neutral-400">
                    No orders in this view.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-neutral-50/60 transition">
                    <td className="px-6 py-4 font-mono font-bold text-neutral-900">
                      {order.order_number}
                      <div className="text-[11px] font-normal text-neutral-400 font-sans mt-0.5">
                        {new Date(order.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-neutral-900">{order.customer_name}</p>
                      <a
                        href={`tel:${order.customer_phone}`}
                        className="text-xs text-blue-600 hover:underline block mt-0.5"
                      >
                        {order.customer_phone}
                      </a>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <p className="truncate text-xs text-neutral-700">{order.customer_address}</p>
                      <span className="text-[11px] font-medium text-neutral-500">{order.customer_city}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {Array.isArray(order.items) &&
                          order.items.map((item: any, idx: number) => (
                            <div key={idx} className="text-xs">
                              <span className="font-medium text-neutral-800">{item.title}</span>
                              <span className="text-neutral-400 ml-1">× {item.quantity}</span>
                            </div>
                          ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-neutral-900">
                      Rs. {Number(order.total_amount).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        disabled={updatingId === order.id}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value as any)
                        }
                        className="text-xs font-medium border border-neutral-300 rounded-lg px-2.5 py-1.5 bg-white text-neutral-800 focus:ring-1 focus:ring-neutral-900 disabled:opacity-50"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered (Paid)</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
