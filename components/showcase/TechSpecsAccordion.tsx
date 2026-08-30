"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Cpu, HardDrive, Smartphone, Battery, Wifi, Shield } from "lucide-react"

export default function TechSpecsAccordion({
  specs = {
    "Display Size": "6.7\" (170.1mm) FHD+ Super AMOLED (1080 x 2340)",
    "Refresh Rate": "120Hz Adaptive",
    "Rear Camera": "50.0 MP (F1.8, OIS) + 8.0 MP Ultra-Wide + 2.0 MP Macro",
    "Front Camera": "13.0 MP (F2.2)",
    "Battery Capacity": "5,000 mAh (Typical)",
    "Charging": "45W Super Fast Charging",
    "Processor": "Octa-Core 5G Processor (2.4GHz, 2GHz)",
    "Memory & Storage": "8GB RAM + 256GB Internal Storage (MicroSD up to 1TB)",
    "Network": "5G Sub6 FDD, 5G Sub6 TDD, 4G LTE, Dual-SIM",
    "Durability": "IP67 Water & Dust Resistance + Gorilla Glass",
    "OS": "One UI with 4 Generations of OS Upgrades & 5 Years Security Updates",
  },
}: {
  specs?: Record<string, string>
}) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <section id="specs" className="max-w-4xl mx-auto px-6 py-16">
      <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 block mb-1">
              Specifications
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              Technical Specifications
            </h3>
          </div>
          <button className="p-2 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100 transition">
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-8 divide-y divide-neutral-200 border-t border-neutral-200 text-sm">
            {Object.entries(specs).map(([key, value]) => (
              <div key={key} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="font-semibold text-neutral-900">{key}</span>
                <span className="sm:col-span-2 text-neutral-600 font-normal">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
