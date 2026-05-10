import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const items = [
  {
    id: "piti",
    title: "Şəki Pitisi",
    desc: "Gil küpədə bişirilən ənənəvi yemək",
    url:
      "https://images.unsplash.com/photo-1737210236138-bd58c5ce3a2e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMG1lYXQlMjBzdGV3JTIwaW4lMjBjbGF5JTIwcG90fGVufDB8fHx8MTc3ODQ1NDAzNXww&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "dolma",
    title: "Yarpaq Dolması",
    desc: "Üzüm yarpağında incə tam",
    url:
      "https://images.pexels.com/photos/36995533/pexels-photo-36995533.jpeg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "kabab",
    title: "Kabab Çeşidləri",
    desc: "Ocağın istisində közərmiş ət",
    url:
      "https://images.unsplash.com/photo-1763480005787-67c0fe4ee8f2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwbWVhdCUyMHNrZXdlcnMlMjBmaXJlfGVufDB8fHx8MTc3ODQ1NDAzNXww&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "plov",
    title: "Şah Plov",
    desc: "Zəfəranlı, qonağa layiq süfrə",
    url:
      "https://images.unsplash.com/photo-1774669063671-1f34847a661d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxyaWNlJTIwcGlsYWYlMjBkaXNofGVufDB8fHx8MTc3ODQ1NDAzNXww&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    id: "paxlava",
    title: "Şəki Paxlavası",
    desc: "Püstəli, ballı, yüngül",
    url:
      "https://images.unsplash.com/photo-1749549028968-eb3df3181c34?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwxfHxiYWtsYXZhJTIwZGVzc2VydCUyMHdpdGglMjBwaXN0YWNoaW9zfGVufDB8fHx8MTc3ODQ1NDAzNXww&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-2 md:row-span-1",
  },
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  const close = () => setActive(null);
  const next = () =>
    setActive((i) => (i === null ? null : (i + 1) % items.length));
  const prev = () =>
    setActive((i) =>
      i === null ? null : (i - 1 + items.length) % items.length
    );

  useEffect(() => {
    if (active === null) return;
    const handler = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative py-24 md:py-32 bg-[#150d09]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label">Qalereya</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4 font-light tracking-tight">
            Süfrəmizdən <span className="italic text-[#C9A227]">kadrlar</span>
          </h2>
          <div className="gold-divider mt-6 w-32 mx-auto" />
          <p className="mt-6 text-[#E8D8C8]/70 font-light">
            Hər lentə alınmış an — gerçək süfrəmizdən, real qonaqlarımızın
            dadına baxdığı yeməklərdən.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-[180px] md:grid-rows-[260px] auto-rows-[180px] md:auto-rows-[260px] gap-3 md:gap-4">
          {items.map((it, idx) => (
            <motion.button
              key={it.id}
              data-testid={`gallery-item-${it.id}`}
              onClick={() => setActive(idx)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative zoom-img ${it.span} border border-[#C9A227]/10 hover:border-[#C9A227]/40 transition-all`}
            >
              <img src={it.url} alt={it.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150d09] via-[#150d09]/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 flex items-end p-5 md:p-6">
                <div className="text-left">
                  <h3 className="font-serif text-white text-xl md:text-2xl">
                    {it.title}
                  </h3>
                  <p className="text-[#E8D8C8]/80 text-xs md:text-sm mt-1 font-light">
                    {it.desc}
                  </p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#150d09]/70 backdrop-blur-md border border-[#C9A227]/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn size={16} className="text-[#C9A227]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            data-testid="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#150d09]/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              data-testid="lightbox-close"
              onClick={close}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-[#C9A227]/40 text-[#C9A227] hover:bg-[#C9A227]/10 flex items-center justify-center transition"
              aria-label="Bağla"
            >
              <X size={22} />
            </button>
            <button
              data-testid="lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[#C9A227]/40 text-[#C9A227] hover:bg-[#C9A227]/10 flex items-center justify-center transition"
              aria-label="Əvvəlki"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              data-testid="lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[#C9A227]/40 text-[#C9A227] hover:bg-[#C9A227]/10 flex items-center justify-center transition"
              aria-label="Növbəti"
            >
              <ChevronRight size={22} />
            </button>

            <motion.div
              key={items[active].id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl overflow-hidden border border-[#C9A227]/20">
                <img
                  src={items[active].url}
                  alt={items[active].title}
                  className="w-full max-h-[75vh] object-cover"
                />
              </div>
              <div className="text-center mt-6">
                <h3 className="font-serif text-3xl text-white">
                  {items[active].title}
                </h3>
                <p className="text-[#E8D8C8]/70 mt-2 font-light">
                  {items[active].desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
