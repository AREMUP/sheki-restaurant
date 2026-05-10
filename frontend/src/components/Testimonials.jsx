import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Aysel M.",
    role: "Bakı sakini",
    text:
      "Şəki Pitisi tam Şəkidəki kimi — ət yumşaq, bulyon ətirli. İllərdir axtardığım dadı tapdım. Mütləq qayıdacam.",
    rating: 5,
  },
  {
    name: "Elvin Q.",
    role: "Doğma müştəri",
    text:
      "Ailəmizlə hər həftə gəlirik. Uşaqlar düşbərəni, biz isə sac qovurmanı çox sevirik. Xidmət səviyyəsi əla.",
    rating: 5,
  },
  {
    name: "Leyla H.",
    role: "Qonaq",
    text:
      "Mühit isti və səmimi, sanki evimizdəyik. Paxlava ağızda əriyir — Şəki ustalarının əlindən çıxan əsl əsərdir.",
    rating: 4,
  },
  {
    name: "Rəşad A.",
    role: "Yemək həvəskarı",
    text:
      "Bakının ən autentik Azərbaycan mətbəxi məkanlarından biri. Şah plov isə xüsusi qonaqlığa layiqdir.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % reviews.length);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    const t = setInterval(next, 6500);
    return () => clearInterval(t);
  }, []);

  const r = reviews[index];

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative py-24 md:py-32 bg-[#150d09] overflow-hidden"
    >
      <div className="absolute inset-0 ornament-bg opacity-[0.05] pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="section-label">Rəylər</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4 font-light tracking-tight">
            Qonaqlarımızın <span className="italic text-[#C9A227]">sözləri</span>
          </h2>
          <div className="gold-divider mt-6 w-32 mx-auto" />
        </motion.div>

        <div className="relative min-h-[280px] md:min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 md:p-14 text-center max-w-3xl mx-auto"
              data-testid={`testimonial-${index}`}
            >
              <Quote
                size={42}
                className="text-[#C9A227] mx-auto mb-6 opacity-80"
                strokeWidth={1}
              />
              <p className="font-serif text-xl md:text-2xl text-white font-light leading-relaxed italic">
                “{r.text}”
              </p>
              <div className="flex justify-center mt-6 gap-1 text-[#C9A227]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < r.rating ? "#C9A227" : "transparent"}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <div className="mt-5">
                <div className="font-serif text-lg text-white">{r.name}</div>
                <div className="text-xs uppercase tracking-[0.25em] text-[#C9A227]/80 mt-1">
                  {r.role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-10">
          <button
            data-testid="testimonial-prev"
            onClick={prev}
            className="w-11 h-11 rounded-full border border-[#C9A227]/40 text-[#C9A227] hover:bg-[#C9A227]/10 flex items-center justify-center transition"
            aria-label="Əvvəlki rəy"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                data-testid={`testimonial-dot-${i}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-[#C9A227]" : "w-1.5 bg-[#C9A227]/30"
                }`}
                aria-label={`Rəy ${i + 1}`}
              />
            ))}
          </div>
          <button
            data-testid="testimonial-next"
            onClick={next}
            className="w-11 h-11 rounded-full border border-[#C9A227]/40 text-[#C9A227] hover:bg-[#C9A227]/10 flex items-center justify-center transition"
            aria-label="Növbəti rəy"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
