"use client";
import { motion } from "framer-motion";
import { ChefHat, Leaf, Wine, Award } from "lucide-react";

const pillars = [
  { icon: Flame, title: "Live Fire Cooking", desc: "Our open kitchen is built around a custom wood-fired oven and charcoal grill. Fire is not a technique — it is the heart of every dish." },
  { icon: Leaf, title: "Provenance First", desc: "Every ingredient is sourced with purpose. We name our farmers and fishermen on the menu because the story behind the food matters as much as the food itself." },
  { icon: Wine, title: "Exceptional Wine", desc: "Our 600-label wine list was built over a decade with Australian producers at its core. Our sommelier team guides every table, from first pour to last." },
  { icon: Award, title: "Recognition", desc: "Two Good Food Guide Hats. Consistently listed in Melbourne&apos;s top 10 restaurants. Chef Thomas Renard was named Victoria&apos;s Chef of the Year in 2023." },
];

import { Flame } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <span className="inline-block bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Our Story</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Born from Fire,
              <span className="block text-stone-500">Grown from the Land</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-5">Ember &amp; Oak opened on Flinders Lane in 2018 with a simple philosophy: cook extraordinary produce over live fire, and let the ingredients tell their own story. Nothing more, nothing less.</p>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">Head chef Thomas Renard trained under three Michelin-starred chefs in Europe before returning to Melbourne to champion Australian produce. Today, Ember &amp; Oak hosts 120 diners nightly across two sittings and remains the most consistent entry on Melbourne&apos;s &ldquo;best restaurants&rdquo; lists.</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "2018", label: "Est. on Flinders Lane" },
                { value: "2 Hats", label: "Good Food Guide" },
                { value: "600+", label: "Wines on list" },
              ].map(({ value, label }) => (
                <div key={label} className="bg-white border border-stone-200 rounded-2xl p-4 text-center">
                  <p className="text-xl font-black text-slate-900 mb-0.5" style={{ fontFamily: "var(--font-display)" }}>{value}</p>
                  <p className="text-slate-400 text-xs font-medium">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-slate-900 font-bold text-sm mb-1.5" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
