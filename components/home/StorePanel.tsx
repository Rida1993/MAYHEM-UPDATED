import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"

export default function StorePanel({ compact = false, contact = false }: { compact?: boolean; contact?: boolean }) {
  return (
    <div className={`w-full ${compact ? "px-4 py-3" : "max-w-xl px-4 py-6 sm:p-8"} text-center bg-black/75 backdrop-blur-2xl border border-red-500/20 rounded-3xl shadow-[0_0_60px_rgba(220,38,38,0.12)]`}>
      <p className="text-xs uppercase tracking-[4px] text-red-400 font-bold mb-2">MAYHEM LABO STORE</p>
      <h3 className={`leading-tight font-extrabold tracking-tight text-white ${compact ? "text-xl sm:text-3xl" : "text-[clamp(1.5rem,6vw,2.5rem)]"}`}>
        {contact ? "Contact Us" : <>Custom 3D Printed{compact ? " " : <br />}Masterpieces.</>}
      </h3>
      <p className={compact ? "mx-auto mt-1 max-w-md text-xs leading-5 text-neutral-300" : "mt-3 text-sm text-neutral-400 max-w-sm mx-auto"}>
        {contact
          ? "Have a question about an order or a custom model? Get in touch with our team."
          : "Order standard collectibles or request personalized 3D models. 100% Cash on Delivery nationwide."}
      </p>
      <div className={compact ? "mt-3" : "mt-7"}>
        <Link
          href={contact ? "/contact" : "#products"}
          className={`inline-flex items-center gap-2.5 px-5 ${compact ? "py-3" : "py-4"} bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-full text-sm uppercase tracking-wider hover:from-red-500 hover:to-orange-400 transition shadow-[0_0_30px_rgba(220,38,38,0.4)]`}
        >
          {contact ? <>Contact Us <ArrowRight size={14} /></> : <>View 3D Collectibles <ArrowDown size={14} /></>}
        </Link>
      </div>
    </div>
  )
}
