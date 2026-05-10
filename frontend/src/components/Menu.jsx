import React from "react";
import { motion } from "framer-motion";

const menu = [
  {
    name: "Şəki Pitisi",
    price: "12 ₼",
    desc: "Gil küpədə bişirilən quzu əti, lobya, alça və zəfəranlı bulyon ilə.",
    badge: "İmza yemək",
  },
  {
    name: "Sac Qovurma",
    price: "18 ₼",
    desc: "Tava sacda közərmiş quzu əti, kartof, bibər və soğanla.",
  },
  {
    name: "Kabab çeşidləri",
    price: "14 ₼",
    desc: "Tikə, lülə, toyuq və qaburğa — kömür ocağının istisində.",
  },
  {
    name: "Düşbərə",
    price: "9 ₼",
    desc: "Əllə açılmış incə xəmir, ət doldurmalı, isti bulyonda.",
  },
  {
    name: "Şah Plov",
    price: "22 ₼",
    desc: "Zəfəranlı düyü, quzu əti, quru meyvə və şabalıd ilə.",
  },
  {
    name: "Şəki Paxlavası",
    price: "6 ₼",
    desc: "Püstə, qoz və bal şərbəti ilə qatlanmış nazik xəmir.",
    badge: "Ev şirniyyatı",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Menu() {
  return (
    <section
      id="menu"
      data-testid="menu-section"
      className="relative py-24 md:py-32 bg-[#0f0805]"
    >
      <div className="absolute inset-0 ornament-bg opacity-[0.04] pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label">Menyu</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4 font-light tracking-tight">
            Süfrəmizin <span className="italic text-[#C9A227]">seçilmişləri</span>
          </h2>
          <div className="gold-divider mt-6 w-32 mx-auto" />
          <p className="mt-6 text-[#E8D8C8]/70 font-light">
            Bunlar yalnız başlanğıcdır — tam menyunu mekanımızda təqdim edirik.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6"
        >
          {menu.map((m, idx) => (
            <motion.div
              key={m.name}
              variants={item}
              data-testid={`menu-item-${idx}`}
              className="group border-b border-[#C9A227]/10 pb-6 hover:border-[#C9A227]/40 transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <h3 className="font-serif text-2xl md:text-3xl text-white font-normal flex-shrink-0">
                  {m.name}
                </h3>
                <span className="flex-1 border-b border-dotted border-[#C9A227]/30 translate-y-[-6px]" />
                <span className="font-serif text-2xl text-[#C9A227] font-medium whitespace-nowrap">
                  {m.price}
                </span>
              </div>
              <div className="mt-2 flex items-start gap-3">
                <p className="text-[#E8D8C8]/70 font-light text-sm md:text-base flex-1">
                  {m.desc}
                </p>
                {m.badge && (
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A227] border border-[#C9A227]/30 rounded-full px-3 py-1 whitespace-nowrap">
                    {m.badge}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-testid="menu-reserve-cta"
            className="btn-primary"
          >
            Süfrə üçün yer ayırt
          </button>
        </motion.div>
      </div>
    </section>
  );
}
