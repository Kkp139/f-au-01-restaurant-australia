"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Utensils, CheckCircle, Phone, Mail, Clock, MapPin, Wine } from "lucide-react";

export default function ReserveForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="reserve" className="py-24 bg-[#0c0a08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_480px] gap-14 items-start">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <span className="inline-block bg-amber-500/12 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Reservations</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Your Table
              <span className="block bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent">Awaits.</span>
            </h2>
            <p className="text-stone-400 text-lg mb-10 leading-relaxed">We seat two services nightly — 6pm and 8:30pm. Reservations are strongly recommended. Walkins are welcome on availability at the bar. Cancellations require 24 hours notice.</p>
            <div className="space-y-5 mb-10">
              {[
                { icon: Phone, label: "Reservations", value: "(03) 9123 4567", href: "tel:0391234567" },
                { icon: Mail, label: "Email", value: "hello@emberandoak.com.au", href: "mailto:hello@emberandoak.com.au" },
                { icon: MapPin, label: "Address", value: "22 Flinders Lane, Melbourne CBD VIC 3000", href: "#" },
                { icon: Clock, label: "Opening Hours", value: "Tue–Sat 6pm–late · Fri Lunch 12–3pm", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-white/6 border border-white/8 flex items-center justify-center flex-shrink-0 group-hover:bg-red-700 group-hover:border-red-600 transition-colors">
                    <Icon className="w-5 h-5 text-amber-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-stone-500 text-xs font-semibold uppercase tracking-wide">{label}</p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1"><Wine className="w-4 h-4 text-amber-400" /><p className="text-amber-300 font-bold text-sm">6-Course Tasting Menu Available Nightly</p></div>
              <p className="text-stone-400 text-sm">Pre-booking recommended. Whole table participation required. Wine pairing available on request. Please advise dietary requirements at time of booking.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}>
            {submitted ? (
              <div className="bg-white/5 border border-amber-500/25 rounded-3xl p-10 text-center">
                <div className="w-16 h-16 bg-red-700 rounded-full flex items-center justify-center mx-auto mb-5"><CheckCircle className="w-8 h-8 text-white" /></div>
                <h3 className="text-white font-black text-xl mb-2" style={{ fontFamily: "var(--font-display)" }}>Reservation Request Received</h3>
                <p className="text-stone-400">We will confirm your booking via email or phone within 2 hours. We look forward to welcoming you.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white/5 border border-white/8 rounded-3xl p-7 space-y-4">
                <h3 className="text-white font-black text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}><Utensils className="w-5 h-5 text-amber-400 inline mr-2" />Reserve Your Table</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">First Name *</label>
                    <input required type="text" placeholder="Sarah" className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white placeholder-stone-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Last Name *</label>
                    <input required type="text" placeholder="Mitchell" className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white placeholder-stone-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Phone *</label>
                  <input required type="tel" placeholder="04xx xxx xxx" className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white placeholder-stone-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Preferred Date *</label>
                    <input required type="date" className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Sitting</label>
                    <select className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                      <option>6:00pm (first sitting)</option>
                      <option>8:30pm (second sitting)</option>
                      <option>Friday Lunch 12pm</option>
                      <option>No preference</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Party Size *</label>
                  <select required className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>1 guest</option>
                    <option>2 guests</option>
                    <option>3 guests</option>
                    <option>4 guests</option>
                    <option>5–6 guests</option>
                    <option>7–10 guests (private dining enquiry)</option>
                    <option>10+ guests (full buyout enquiry)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Dietary Requirements or Special Requests</label>
                  <textarea rows={3} placeholder="Vegetarian, gluten free, anniversary, etc." className="w-full bg-white/6 border border-white/12 focus:border-amber-500/50 text-white placeholder-stone-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none" />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-red-700/30 hover:-translate-y-0.5">
                  <Utensils className="w-5 h-5" /> Request Reservation
                </button>
                <p className="text-center text-stone-500 text-xs">Or call: <a href="tel:0391234567" className="text-amber-400 hover:underline font-semibold">(03) 9123 4567</a></p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
