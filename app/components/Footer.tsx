import { Flame, Phone, Mail, MapPin, Clock, AtSign } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#080604] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-red-700 flex items-center justify-center"><Flame className="w-5 h-5 text-amber-300" /></div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>Ember <span className="text-amber-400">&amp;</span> Oak</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-5">Modern Australian fine dining on Flinders Lane, Melbourne. Live fire cooking, exceptional produce, and an extraordinary wine list. Good Food Guide — 2 Hats.</p>
            <a href="tel:0391234567" className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
              <Phone className="w-4 h-4" /> (03) 9123 4567
            </a>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Experience</h4>
            <ul className="space-y-2.5">
              {["Dinner Service", "Friday Lunch", "6-Course Tasting Menu", "Wine Pairing", "Private Dining", "Chef's Table"].map((s) => (
                <li key={s}><a href="#menu" className="text-stone-400 hover:text-amber-400 text-sm transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Private Events</h4>
            <ul className="space-y-2.5">
              {["The Cellar Room (10–20)", "The Mezzanine (20–40)", "Full Buyout (up to 120)", "Chef's Table (4–6)", "Corporate Dinners", "Milestone Celebrations"].map((t) => (
                <li key={t}><span className="text-stone-400 text-sm">{t}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><a href="tel:0391234567" className="text-stone-400 hover:text-amber-400 text-sm">(03) 9123 4567</a></li>
              <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><a href="mailto:hello@emberandoak.com.au" className="text-stone-400 hover:text-amber-400 text-sm">hello@emberandoak.com.au</a></li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><span className="text-stone-400 text-sm">22 Flinders Lane<br />Melbourne CBD VIC 3000</span></li>
              <li className="flex items-start gap-3"><Clock className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><span className="text-stone-400 text-sm">Tue–Sat 6pm–late<br />Fri Lunch 12pm–3pm</span></li>
              <li className="flex items-start gap-3"><AtSign className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><a href="#" className="text-stone-400 hover:text-amber-400 text-sm">@emberandoakmelbourne</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-600 text-xs">© {new Date().getFullYear()} Ember &amp; Oak. All rights reserved. Melbourne, VIC. Liquor Licence: 36XXXXXX.</p>
          <div className="flex flex-wrap items-center gap-4 text-stone-600 text-xs">
            <span>✓ Good Food Guide 2 Hats</span><span>✓ Licensed Venue</span><span>✓ Private Dining Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
