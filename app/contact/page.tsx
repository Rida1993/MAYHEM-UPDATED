"use client"

import { useState } from "react"

import { Send, MapPin, Mail, Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus("success")
        setForm({ name: "", email: "", subject: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <div id="contact" className="relative z-20 min-h-screen bg-black text-white scroll-mt-20">


      {/* Hero Banner */}
      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-red-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-red-900/10 rounded-full blur-[100px]" />
        </div>
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block text-[10px] font-bold tracking-[5px] uppercase text-red-500 mb-4 border border-red-500/30 bg-red-500/10 px-4 py-1.5 rounded-full">
            GET IN TOUCH
          </span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight uppercase leading-none mb-6">
            Contact{" "}
            <span className="text-red-500" style={{ textShadow: "0 0 40px rgba(239,68,68,0.5)" }}>
              Us
            </span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto leading-relaxed">
            Have a question about a product or order? Send us a message.
          </p>
          <a href="/custom-order" className="mt-5 inline-block font-semibold text-red-400">Request a custom print quote &rarr;</a>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24 space-y-12">

        {/* Contact Form */}
        <div className="bg-white/[0.025] border border-white/10 rounded-3xl p-5 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />

          <h2 className="text-center text-2xl font-black uppercase tracking-wide mb-2">Send a Message</h2>
          <p className="text-center text-neutral-500 text-sm mb-8">We will reply to the email you provide.</p>

          {status === "success" && (
            <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl px-5 py-4 mb-6">
              <CheckCircle size={18} />
              <span className="text-sm font-medium">Message sent! We will be in touch soon.</span>
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-5 py-4 mb-6">
              <AlertCircle size={18} />
              <span className="text-sm font-medium">Something went wrong. Please try again or email us directly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name" maxLength={150}
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Izuku Midoriya"
                  className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-red-500/60 focus:bg-red-500/5 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-red-500/60 focus:bg-red-500/5 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">Subject</label>
              <select
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500/60 transition-all cursor-pointer"
              >
                <option value="" disabled>Select a topic...</option>
                <option value="Custom 3D Print Order">Custom 3D Print Order</option>
                <option value="Order Inquiry">Order Inquiry</option>
                <option value="Shipping and Delivery">Shipping and Delivery</option>
                <option value="Product Information">Product Information</option>
                <option value="Collaboration">Collaboration</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">Message</label>
              <textarea
                id="contact-message"
                name="message" maxLength={10000}
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Tell us what you have in mind..."
                className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-red-500/60 focus:bg-red-500/5 transition-all resize-none"
              />
            </div>

            <button
              id="contact-submit-btn"
              type="submit"
              disabled={status === "sending"}
              className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 disabled:bg-red-900/50 disabled:cursor-not-allowed text-white font-bold uppercase tracking-widest text-sm py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] group"
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Contact Info + Map */}
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            {/* Email */}
            <div className="group flex items-start gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-red-500/40 hover:bg-red-500/5 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                <Mail size={18} className="text-red-400" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-1">Email</p>
                <a href="mailto:zakstudio24@gmail.com" className="text-white font-semibold hover:text-red-400 transition-colors text-lg">
                  zakstudio24@gmail.com
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="group flex items-start gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-red-500/40 hover:bg-red-500/5 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                <MapPin size={18} className="text-red-400" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-1">Address</p>
                <p className="text-white font-semibold text-lg">Block 3, Gulistan E Johar</p>
                <p className="text-neutral-400 text-sm">Karachi, Pakistan</p>
              </div>
            </div>

            {/* Hours */}
            <div className="group flex items-start gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-red-500/40 hover:bg-red-500/5 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                <Clock size={18} className="text-red-400" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-1">Business Hours</p>
                <p className="text-white font-semibold text-lg">9:00 AM - 6:00 PM</p>
                <p className="text-neutral-400 text-sm">Monday to Saturday</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 h-72 lg:flex-1">
            <iframe
              title="Mayhem Labo Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.5!2d67.1183!3d24.9205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06e9df7b15%3A0x8f4e62e1f4ad7b69!2sGulistan-e-Johar%20Block%203%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1693000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.85) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-3 left-3 bg-black/80 border border-red-500/40 rounded-xl px-3 py-2 flex items-center gap-2 backdrop-blur-sm">
              <MapPin size={13} className="text-red-500" />
              <span className="text-xs font-semibold text-white">Block 3, Gulistan E Johar, Karachi</span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-white/5 py-8 text-center">
        <p className="text-neutral-600 text-xs tracking-widest uppercase">
          2024 Mayhem Labo - Where Ideas Take Shape
        </p>
      </div>
    </div>
  )
}
