"use client";
import { motion } from "framer-motion";
import { Users, Wine, Utensils, Camera } from "lucide-react";

const options = [
  { icon: Users, title: "The Cellar Room", desc: "An intimate private dining room for 10–20 guests. Surrounded by our curated wine collection, with bespoke menus tailored to your group. Ideal for corporate dinners and milestone celebrations.", capacity: "10–20 guests", color: "bg-red-100 text-red-700" },
  { icon: Wine, title: "The Mezzanine", desc: "A semi-private space with views over the main dining room. Suitable for 20–40 guests, with a dedicated sommelier and customised drinks packages.", capacity: "20–40 guests", color: "bg-amber-100 text-amber-700" },
  { icon: Utensils, title: "Full Restaurant Buyout", desc: "Reserve the entire restaurant for your exclusive event. Capacity up to 80 guests for seated dinner, 120 for cocktail reception. Complete menu and decor customisation.", capacity: "Up to 120 guests", color: "bg-stone-100 text-stone-700" },
  { icon: Camera, title: "Chef&apos;s Table", desc: "An ultra-exclusive experience for 4–6 guests. Positioned in front of the open kitchen with a custom 8–10 course menu created personally by Chef Thomas Renard.", capacity: "4–6 guests", color: "bg-orange-100 text-orange-700" },
];

export default function PrivateDining() {
  return (
    <section id="private" className="py-24 bg-[#0c0a08] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#7f1d1d18_0%,_transparent_65%)]" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-500/12 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Private Events</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Make it Unforgettable</h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">From intimate dinners to full restaurant buyouts — our events team creates bespoke experiences that leave lasting impressions.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {options.map(({ icon: Icon, title, desc, capacity, color }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors">
              <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-amber-400 text-xs font-bold mb-3">{capacity}</p>
              <p className="text-stone-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#reserve" className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-7 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-red-700/30">
            Enquire About Private Dining
          </a>
        </div>
      </div>
    </section>
  );
}
