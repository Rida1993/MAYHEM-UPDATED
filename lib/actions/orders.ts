"use server"

import { deliveryFee, deliveryLabel, paymentMethod, paymentTerms } from "@/lib/payment"
import { requireAdmin } from "../auth"
import { notifySubmission, validEmail } from "../notifications"

import { getDbPool, initDb, Order, OrderItem } from "@/lib/db"

export type CreateOrderInput = {
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  customer_city: string
  items: OrderItem[]
}

export type CreateOrderResult = {
  success: boolean
  orderNumber?: string
  error?: string
}

export async function createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
  await initDb()
  const db = getDbPool()
  const email = input.customer_email
  if (!validEmail(email)) {
    return { success: false, error: "Please enter a valid email address." }
  }

  if (!Array.isArray(input.items) || !input.items.length || input.items.some(i => !i?.title || typeof i.title !== "string" || !Number.isSafeInteger(i.quantity) || i.quantity < 1 || !Number.isFinite(i.price) || i.price < 0)) {
    return { success: false, error: "Cannot create order with an empty cart." }
  }

  if (!input.customer_name || !input.customer_phone || !input.customer_address || !input.customer_city) {
    return { success: false, error: "Please fill in all delivery details." }
  }

  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal + deliveryFee

  try {
    // Generate order number like ORD-8492
    const randomSuffix = Math.floor(1000 + Math.random() * 9000)
    const orderNumber = `ORD-${randomSuffix}`

    const res = await db.query(
      `INSERT INTO store_orders (order_number, customer_name, customer_phone, customer_address, customer_city, items, total_amount, payment_method, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending')
       RETURNING order_number;`,
      [
        orderNumber,
        input.customer_name,
        input.customer_phone,
        input.customer_address,
        input.customer_city,
        JSON.stringify(input.items),
        total,
        paymentMethod,
      ]
    )

    const money = (amount: number) => "Rs. " + Number(amount).toLocaleString("en-US")
    await notifySubmission({
      kind: "Order", email, reference: orderNumber,
      fields: [
        ["Order number", orderNumber],
        ...input.items.map((item): [string,string] => ["Item", item.quantity + " × " + item.title + " — " + money(item.quantity * item.price)]),
        ["Subtotal", money(subtotal)],
        ["Shipping", deliveryLabel + " · 20–25 days"], ["Payment", paymentTerms],
        ["Total", money(total)],
      ],
      privateFields: [["Name", input.customer_name], ["Phone", input.customer_phone],
        ["Address", input.customer_address], ["City", input.customer_city]],
    })
    return {
      success: true,
      orderNumber: res.rows[0].order_number,
    }
  } catch (error: any) {
    console.error("Error creating order:", error)
    return { success: false, error: error.message || "Failed to place order." }
  }
}

export async function getOrders(): Promise<Order[]> {
  await requireAdmin()
  const db = getDbPool()

  try {
    const res = await db.query(
      `SELECT id, order_number, customer_name, customer_phone, customer_address, customer_city, items, total_amount::float, payment_method, status, created_at
       FROM store_orders 
       ORDER BY created_at DESC`
    )
    return res.rows
  } catch (error) {
    console.error("Error fetching orders:", error)
    return []
  }
}

export async function updateOrderStatus(
  orderId: string,
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
): Promise<{ success: boolean; error?: string }> {
  await requireAdmin()
  await initDb()
  const db = getDbPool()

  try {
    await db.query(
      `UPDATE store_orders 
       SET status = $1 
       WHERE id = $2`,
      [status, orderId]
    )
    return { success: true }
  } catch (error: any) {
    console.error("Error updating order status:", error)
    return { success: false, error: error.message }
  }
}
