import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X, Phone } from "lucide-react";

const links = [
  { id: "hero", label: "Ana səhifə" },
  { id: "features", label: "Üstünlüklər" },
  { id: "about", label: "Haqqımızda" },
  { id: "gallery", label: "Qalereya" },
  { id: "menu", label: "Menyu" },
  { id: "testimonials", label: "Rəylər" },
  { id: "contact", label: "Əlaqə" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      data-testid="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#150d09]/90 backdrop-blur-xl border-b border-[#C9A227]/15 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <button
          onClick={() => scrollTo("hero")}
          data-testid="navbar-brand"
          className="flex items-center gap-3 group"
        >
          <span className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A227]/40 group-hover:border-[#C9A227] transition">
            <span className="font-serif text-[#C9A227] text-xl leading-none">Ş</span>
          </span>
          <div className="text-left leading-tight">
            <div className="font-serif text-lg md:text-xl text-white tracking-wide">
              Şəki Restoranı
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A227]/80">
              Bakı · 1 yer
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => scrollTo(l.id)}
              className="text-sm text-[#E8D8C8]/80 hover:text-[#C9A227] transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#C9A227] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+994705021383"
            data-testid="navbar-call-button"
            className="hidden md:inline-flex items-center gap-2 btn-primary text-sm"
          >
            <Phone size={16} strokeWidth={2} />
            070 502 13 83
          </a>
          <button
            data-testid="mobile-menu-toggle"
            className="lg:hidden p-2 text-[#C9A227]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menyu"
          >
            {open ? <X size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden bg-[#150d09]/95 backdrop-blur-xl border-t border-[#C9A227]/15"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  data-testid={`mobile-nav-${l.id}`}
                  className="text-left text-[#E8D8C8] hover:text-[#C9A227] py-2 border-b border-[#C9A227]/10"
                >
                  {l.label}
                </button>
              ))}
              <a
                href="tel:+994705021383"
                data-testid="mobile-call-button"
                className="btn-primary text-center text-sm mt-2 inline-flex items-center justify-center gap-2"
              >
                <Phone size={16} /> 070 502 13 83
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
