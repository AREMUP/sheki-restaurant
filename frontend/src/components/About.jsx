import React from "react";
import { motion } from "framer-motion";

const INTERIOR =
  "https://images.unsplash.com/photo-1768697358705-c1b60333da35?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXJtJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwdGFibGV8ZW58MHx8fHwxNzc4NDU0MDM1fDA&ixlib=rb-4.1.0&q=85";

const SECOND =
  "https://images.unsplash.com/photo-1774669063671-1f34847a661d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxyaWNlJTIwcGlsYWYlMjBkaXNofGVufDB8fHx8MTc3ODQ1NDAzNXww&ixlib=rb-4.1.0&q=85";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 ornament-bg opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="zoom-img aspect-[4/5] rounded-2xl overflow-hidden border border-[#C9A227]/15">
            <img src={INTERIOR} alt="Şəki Restoranı interyeri" />
          </div>
          <div className="hidden md:block absolute -bottom-10 -right-10 w-40 h-52 rounded-2xl overflow-hidden border border-[#C9A227]/30 shadow-2xl">
            <img
              src={SECOND}
              alt="Plov təqdimatı"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -left-6 w-24 h-24 border-l border-t border-[#C9A227]/40 rounded-tl-2xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.15 }}
          className="lg:col-span-7 lg:pl-6"
        >
          <span className="section-label">Bizim hekayəmiz</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mt-4 font-light tracking-tight leading-[1.1]">
            Şəkidən gələn <span className="italic text-[#C9A227]">ləzzət</span>,
            Bakıda davam edən{" "}
            <span className="italic text-[#C9A227]">ənənə</span>
          </h2>

          <div className="gold-divider w-32 mt-7 mb-7" />

          <div className="space-y-5 text-[#E8D8C8]/85 font-light leading-relaxed text-base md:text-lg">
            <p>
              Şəki Restoranı — yüzilliklərlə qorunan reseptləri Bakının
              ürəyinə gətirən mekandır. Hər yeməyimizin arxasında bir nəsil
              hekayəsi, bir ailə süfrəsinin xatirəsi dayanır.
            </p>
            <p>
              Pitimizi hələ də gil küpələrdə, kömür ocağında bişiririk. Düşbərə
              əllə açılır, paxlavanın yarpaqları nəsillərdən gələn üsulla
              yığılır. Burada hər yemək — sadəcə yemək deyil, <em className="text-[#C9A227] not-italic">Şəki mədəniyyətinin canlı təcəssümüdür</em>.
            </p>
            <p>
              Yerli qonaqların və qonaq olan dostların sevimli ünvanına
              çevrilməyimizin sirri sadədir: təbii məhsullar, əsl ustalar və
              qonağa evindəki kimi yanaşan səmimi komanda.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { num: "15+", label: "İllik ənənə" },
              { num: "4.4", label: "Müştəri reytinqi" },
              { num: "30+", label: "Milli yemək" },
            ].map((s) => (
              <div
                key={s.label}
                data-testid={`about-stat-${s.label}`}
                className="text-center border-t border-[#C9A227]/15 pt-5"
              >
                <div className="font-serif text-3xl md:text-4xl text-[#C9A227] font-light">
                  {s.num}
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#E8D8C8]/60 mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
