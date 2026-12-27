import Link from "next/link"
import { ArrowUp, Mail, MapPin } from "lucide-react"
import BrandLogo from "./BrandLogo"

const sections = [
  { title: "Explore", links: [
    ["3D Collectibles", "/#products"],
    ["Gallery", "/gallery"],
    ["Custom Prints", "/custom-order"],
  ] },
  { title: "Customer care", links: [
    ["My account", "/account"],
    ["Shopping cart", "/cart"],
    ["Contact us", "/contact"],
  ] },
]

export default function Footer() {
  return (
    <footer className="relative z-20 mt-auto border-t border-red-500/25 bg-[#080606] bg-[radial-gradient(ellipse_at_top_left,#300909,transparent_50%)] text-sm text-neutral-300">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 py-12 lg:grid-cols-[1.4fr_1fr_1fr_1.25fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="block w-56 max-w-full" aria-label="Mayhem Labo home">
              <BrandLogo />
            </Link>
            <p className="mt-4 font-semibold tracking-wide text-white">Where ideas take shape</p>
            <p className="mt-2 max-w-xs leading-6 text-neutral-400">Hand-painted collectibles and custom 3D prints from Karachi, Pakistan.</p>
          </div>
          {sections.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-red-400">{title}</h2>
              <ul className="space-y-3">
                {links.map(([label, href]) => (
                  <li key={href}><Link className="transition hover:text-white hover:underline" href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-red-400">Our studio</h2>
            <address className="space-y-3 not-italic">
              <a href="mailto:zakstudio24@gmail.com" className="flex items-center gap-2 hover:text-white">
                <Mail size={16} className="text-red-400" aria-hidden />zakstudio24@gmail.com
              </a>
              <p className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-red-400" aria-hidden />Block 3, Gulistan E Johar, Karachi</p>
            </address>
            <p className="mt-3 text-neutral-400">Mon–Sat · 9 AM–6 PM</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-neutral-400">
          <span>© {new Date().getFullYear()} Mayhem Labo. All rights reserved.</span>
          <a href="#top" className="flex items-center gap-2 text-white hover:text-red-400">Back to top <ArrowUp size={15} aria-hidden /></a>
        </div>
      </div>
    </footer>
  )
}
