import Link from "next/link"
import { CheckCircle2, ArrowRight, Package, PhoneCall, ShieldCheck } from "lucide-react"

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>
}) {
  const resolved = await searchParams
  const orderNumber = resolved.order || "ORD-XXXX"

  return (
    <main className="max-w-xl mx-auto px-6 py-20 text-center">
      <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100">
        <CheckCircle2 size={40} />
      </div>

      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
        Order Confirmed
      </span>

      <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mt-4">
        Thank You for Your Order!
      </h1>

      <div className="mt-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 inline-block text-sm">
        <span className="text-neutral-500">Order Reference: </span>
        <span className="font-mono font-bold text-neutral-900">{orderNumber}</span>
      </div>

      <div className="mt-8 text-left bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm space-y-4 text-sm">
        <h3 className="font-semibold text-neutral-900 border-b border-neutral-100 pb-2">
          What happens next?
        </h3>

        <div className="flex items-start gap-3">
          <PhoneCall size={18} className="text-neutral-700 shrink-0 mt-0.5" />
          <p className="text-neutral-600">
            Our team will call or message your phone number to confirm your delivery address.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Package size={18} className="text-neutral-700 shrink-0 mt-0.5" />
          <p className="text-neutral-600">
            Your package will be dispatched via express courier (2-4 business days).
          </p>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck size={18} className="text-neutral-700 shrink-0 mt-0.5" />
          <p className="text-neutral-600">
            Please keep the exact cash amount ready for the delivery rider upon delivery.
          </p>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition shadow-sm"
        >
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  )
}
