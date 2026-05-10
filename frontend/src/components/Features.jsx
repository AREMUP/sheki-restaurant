import React from "react";
import { motion } from "framer-motion";
import { Flame, Leaf, Heart } from "lucide-react";

const items = [
  {
    icon: Flame,
    title: "Həqiqi Şəki Pitisi",
    desc: "Gil küpələrdə, kömür üzərində — Şəki ustalarının ənənəvi resepti ilə bişirilir.",
  },
  {
    icon: Leaf,
    title: "Təbii məhsullar",
    desc: "Hər gün təzə seçilmiş ət, göyərti və ədviyyat — yalnız yerli və etibarlı təchizatçılardan.",
  },
  {
    icon: Heart,
    title: "Ailəvi mühit",
    desc: "Yumşaq işıq, isti qonaqpərvərlik və evdəkindən fərqlənməyən səmimi atmosfer.",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Features() {
  return (
    <section
      id="features"
      data-testid="features-section"
      className="relative py-24 md:py-32 bg-[#150d09]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-label">Üstünlüklərimiz</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4 font-light tracking-tight">
            Niyə <span className="italic text-[#C9A227]">bizi</span> seçirlər
          </h2>
          <div className="gold-divider mt-6 w-32 mx-auto" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {items.map(({ icon: Icon, title, desc }, idx) => (
            <motion.div
              key={title}
              variants={item}
              data-testid={`feature-card-${idx}`}
              className="glass-card p-8 md:p-10 group cursor-default"
            >
              <div className="w-14 h-14 rounded-full border border-[#C9A227]/40 flex items-center justify-center mb-6 group-hover:border-[#C9A227] group-hover:bg-[#C9A227]/10 transition-all duration-500">
                <Icon
                  size={24}
                  className="text-[#C9A227] group-hover:scale-110 transition-transform"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-3 font-normal">
                {title}
              </h3>
              <p className="text-[#E8D8C8]/75 leading-relaxed font-light">
                {desc}
              </p>
              <div className="mt-6 gold-divider opacity-40 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
