import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";

const HERO_BG =
  "https://images.unsplash.com/photo-1737210236138-bd58c5ce3a2e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMG1lYXQlMjBzdGV3JTIwaW4lMjBjbGF5JTIwcG90fGVufDB8fHx8MTc3ODQ1NDAzNXww&ixlib=rb-4.1.0&q=85";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.2]);

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden flex items-center"
    >
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 overflow-hidden"
      >
        <img
          src={HERO_BG}
          alt="Ənənəvi Şəki Pitisi gil qabda"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Vignette + gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#150d09]/40 via-[#150d09]/55 to-[#150d09] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#150d09]/80 via-[#150d09]/30 to-transparent pointer-events-none" />
      <div className="absolute inset-0 ornament-bg opacity-[0.08] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="section-label inline-flex items-center gap-3 mb-6"
            data-testid="hero-tagline"
          >
            <span className="w-8 h-px bg-[#C9A227]" />
            Bakı · Badamdar
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-white text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.05]"
            data-testid="hero-heading"
          >
            Şəki ləzzətlərini{" "}
            <span className="italic text-[#C9A227]">Bakının</span> mərkəzində
            dadın
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
            className="mt-7 text-[#E8D8C8]/85 text-lg md:text-xl font-light leading-relaxed max-w-2xl"
            data-testid="hero-subheading"
          >
            Həqiqi Şəki Pitisi, ənənəvi Azərbaycan reseptləri və ailəvi mühit —
            bir mekanda. Ustaların sirri ilə hazırlanan yeməklər, isti
            qonaqpərvərliyimizlə süfrənizə gəlir.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={scrollToMenu}
              data-testid="hero-cta-button"
              className="btn-primary inline-flex items-center gap-2"
            >
              Menyuya bax
              <ChevronDown size={18} />
            </button>

            <a
              href="#contact"
              data-testid="hero-reserve-button"
              className="btn-outline"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Yer ayırt
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-10 inline-flex items-center gap-3 px-5 py-3 rounded-full glass-card"
            data-testid="hero-trust-badge"
          >
            <div className="flex items-center gap-1 text-[#C9A227]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < 4 ? "#C9A227" : "transparent"}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-sm text-[#E8D8C8]">
              <span className="font-medium text-white">4.4 reytinq</span>
              <span className="mx-2 text-[#C9A227]">•</span>
              <span>115 rəy</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#C9A227]/70"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Aşağı sürüşdür</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
