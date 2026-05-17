"use client";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, Award, ArrowRight, ChefHat } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#0c0a08] overflow-hidden pt-16">
      {/* Deep fire-glow backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#7f1d1d25_0%,_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#78350f20_0%,_transparent_60%)]" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(180,83,9,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute top-24 right-20 w-96 h-96 bg-red-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-16 w-80 h-80 bg-amber-900/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* Left */}
        <motion.div initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" as const }}>
          <div className="inline-flex items-center gap-2 bg-amber-500/12 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <Award className="w-3.5 h-3.5" /> Good Food Guide · 2 Hats · Melbourne CBD
          </div>
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-none mb-6" style={{ fontFamily: "var(--font-display)" }}>
            Fire.
            <span className="block text-amber-400">Craft.</span>
            <span className="block text-stone-300">Pleasure.</span>
          </h1>
          <p className="text-stone-400 text-lg leading-relaxed mb-8 max-w-lg">
            Modern Australian cuisine rooted in fire, wood, and the finest seasonal produce. Every dish tells the story of a relationship with a farmer, a fisherman, or a forager.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <a href="#reserve" className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-xl shadow-red-700/30 hover:-translate-y-0.5">
              Reserve a Table <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#menu" className="flex items-center gap-2 bg-white/8 hover:bg-white/12 border border-white/15 text-white px-6 py-3.5 rounded-xl font-bold transition-all">
              View Menu
            </a>
          </div>
          <div className="flex flex-wrap gap-5">
            {[
              { icon: Award, text: "2 Good Food Guide Hats" },
              { icon: ChefHat, text: "Chef Thomas Renard" },
              { icon: Star, text: "4.9 · 380+ reviews" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-stone-400 text-sm">
                <Icon className="w-4 h-4 text-amber-400 flex-shrink-0" /> {text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — info cards */}
        <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" as const }}
          className="hidden lg:flex flex-col gap-5">
          {/* Feature card */}
          <div className="bg-white/5 border border-white/8 rounded-3xl p-7">
            <p className="text-stone-500 text-xs font-bold uppercase tracking-widest mb-5">Tonight&apos;s Highlights</p>
            <div className="space-y-4">
              {[
                { course: "Entrée", dish: "Charred Fremantle octopus, nduja butter, pickled celery", price: "$32" },
                { course: "Main", dish: "Dry-aged Gippsland duck, cherry, radicchio, jus", price: "$58" },
                { course: "Dessert", dish: "Dark chocolate ganache, miso caramel, burnt cream", price: "$24" },
              ].map(({ course, dish, price }) => (
                <div key={course} className="flex items-start justify-between gap-4 border-b border-white/6 pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-amber-400 text-xs font-bold uppercase tracking-wide mb-0.5">{course}</p>
                    <p className="text-white text-sm font-medium leading-snug">{dish}</p>
                  </div>
                  <p className="text-stone-300 text-sm font-black flex-shrink-0">{price}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <MapPin className="w-5 h-5 text-amber-400 mb-2" />
              <p className="text-white font-bold text-sm">22 Flinders Lane</p>
              <p className="text-stone-400 text-xs mt-0.5">Melbourne CBD VIC 3000</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <Clock className="w-5 h-5 text-amber-400 mb-2" />
              <p className="text-white font-bold text-sm">Tue–Sat 6pm–late</p>
              <p className="text-stone-400 text-xs mt-0.5">Fri lunch 12pm–3pm</p>
            </div>
          </div>
          <div className="bg-red-900/30 border border-red-700/30 rounded-2xl p-5 flex items-center gap-4">
            <div className="flex gap-0.5">{[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
            <div>
              <p className="text-white font-bold text-sm">Voted Melbourne&apos;s Best New Restaurant</p>
              <p className="text-stone-400 text-xs">The Age Good Food Guide 2024</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,48 C240,72 480,16 720,40 C960,64 1200,8 1440,32 L1440,56 L0,56 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
