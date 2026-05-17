"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Sarah L.", suburb: "South Yarra", rating: 5, text: "The dry-aged duck was one of the finest things I have ever eaten. Thomas Renard is cooking at the absolute top of his game. This is Melbourne dining at its very best.", occasion: "Anniversary", gradient: "from-stone-50 to-stone-100", border: "border-stone-200" },
  { name: "James & Mei T.", suburb: "Toorak", rating: 5, text: "We did the 6-course tasting menu with wine pairing. Every single course was extraordinary — technically perfect and absolutely delicious. The sommelier was exceptional.", occasion: "Birthday Dinner", gradient: "from-red-50 to-orange-50", border: "border-red-200" },
  { name: "Mark P.", suburb: "Carlton", rating: 5, text: "Two visits in three months — that says everything. The kingfish sashimi is the best I have had outside of Japan. Service is warm and knowledgeable without being stuffy.", occasion: "Regular Guest", gradient: "from-amber-50 to-yellow-50", border: "border-amber-200" },
  { name: "Good Food Guide", suburb: "Editorial Review", rating: 5, text: "Renard has created something rare in Melbourne — a restaurant with genuine soul and exceptional technical cooking. The fire is the star, but the produce behind it is the real story.", occasion: "Press Review", gradient: "from-stone-50 to-neutral-100", border: "border-stone-300" },
  { name: "Claire B.", suburb: "Fitzroy", rating: 5, text: "Hosted our firm&apos;s client dinner in the Cellar Room. The private dining coordinator was flawless — the bespoke menu impressed every guest. We will be back every quarter.", occasion: "Corporate Dinner", gradient: "from-orange-50 to-red-50", border: "border-orange-200" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Guest Reviews</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>What Our Guests Say</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}</div>
            <span className="text-slate-700 font-bold">4.9 / 5</span>
            <span className="text-slate-400 text-sm">· 380+ verified reviews</span>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ name, suburb, rating, text, occasion, gradient, border }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className={`bg-gradient-to-br ${gradient} border ${border} rounded-2xl p-6 relative`}>
              <Quote className="w-8 h-8 text-stone-200 absolute top-5 right-5 opacity-60" />
              <div className="flex gap-0.5 mb-4">{[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-5 font-medium">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-700 flex items-center justify-center text-white text-sm font-black" style={{ fontFamily: "var(--font-display)" }}>{name[0]}</div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{name}</p>
                    <p className="text-slate-400 text-xs">{suburb}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-red-700 bg-red-100 px-2.5 py-1 rounded-full">{occasion}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
