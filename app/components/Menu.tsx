"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const categories = ["Entrées", "Mains", "Desserts", "Tasting Menu"];

const menuItems: Record<string, { name: string; desc: string; price: string; tags?: string[] }[]> = {
  "Entrées": [
    { name: "Charred Fremantle Octopus", desc: "Nduja butter, pickled celery, smoked paprika oil, crispy capers", price: "$32", tags: ["GF"] },
    { name: "Heirloom Tomato & Burrata", desc: "Aged balsamic, basil oil, Maldon sea salt, sourdough crostini", price: "$26", tags: ["V", "GF available"] },
    { name: "Sashimi-Grade Kingfish", desc: "Yuzu kosho, cucumber, radish, finger lime, sesame", price: "$34", tags: ["GF", "Raw"] },
    { name: "Crispy Duck Liver Parfait", desc: "Grilled brioche, cornichons, onion jam, micro herbs", price: "$28" },
  ],
  "Mains": [
    { name: "Dry-Aged Gippsland Duck", desc: "Cherry jus, radicchio, compressed pear, hazelnuts, duck fat potato", price: "$58", tags: ["GF"] },
    { name: "Grass-Fed Black Angus Eye Fillet", desc: "Café de Paris butter, bone marrow, watercress, hand-cut chips", price: "$62", tags: ["GF"] },
    { name: "Line-Caught South Gippsland Snapper", desc: "Clam chowder, fennel, chervil, finger lime beurre blanc", price: "$54", tags: ["GF"] },
    { name: "Seasonal Mushroom Risotto", desc: "Truffle oil, aged Parmigiano, crispy sage, walnut crumb", price: "$44", tags: ["V", "GF"] },
  ],
  "Desserts": [
    { name: "Valrhona Chocolate Ganache", desc: "Miso caramel, hazelnut praline, burnt cream, cocoa soil", price: "$24" },
    { name: "Seasonal Fruit Pavlova", desc: "Chantilly cream, passionfruit curd, toasted coconut, mango", price: "$22", tags: ["GF"] },
    { name: "Artisan Cheese Selection", desc: "Three Australian cheeses, quince paste, muscatels, lavosh", price: "$28" },
    { name: "Petit Fours", desc: "Chef&apos;s daily selection of house-made chocolates and confections", price: "$16", tags: ["V"] },
  ],
  "Tasting Menu": [
    { name: "6-Course Signature Menu", desc: "Chef Thomas Renard&apos;s complete seasonal journey — paired wines available. Whole table participation required. Dietary requirements accommodated.", price: "$175 pp" },
    { name: "Wine Pairing", desc: "Sommelier-selected wines across 6 courses — Australian and international. Premium pairing upgrade available.", price: "+$110 pp" },
    { name: "Non-Alcoholic Pairing", desc: "Creative house-made sodas, ferments, and pressed juices paired with each course.", price: "+$65 pp" },
  ],
};

export default function Menu() {
  const [active, setActive] = useState("Entrées");
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Seasonal Menu</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>What We&apos;re Cooking</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">Our menu changes with the seasons and the relationships we build with our producers. All menus are subject to seasonal availability.</p>
        </motion.div>
        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${active === cat ? "bg-red-700 text-white shadow-lg shadow-red-700/20" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
              {cat}
            </button>
          ))}
        </div>
        {/* Menu items */}
        <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
          className="divide-y divide-slate-100">
          {menuItems[active].map(({ name, desc, price, tags }) => (
            <div key={name} className="flex items-start justify-between gap-6 py-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="text-slate-900 font-black text-base" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                  {tags?.map((t) => (
                    <span key={t} className="flex items-center gap-0.5 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                      {t === "V" && <Leaf className="w-2.5 h-2.5" />} {t}
                    </span>
                  ))}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
              <p className="text-slate-900 font-black text-base flex-shrink-0" style={{ fontFamily: "var(--font-display)" }}>{price}</p>
            </div>
          ))}
        </motion.div>
        <p className="text-center text-slate-400 text-xs mt-8">V = Vegetarian · GF = Gluten Free · Please inform us of all dietary requirements when booking. A 10% surcharge applies on weekends and public holidays.</p>
      </div>
    </section>
  );
}
