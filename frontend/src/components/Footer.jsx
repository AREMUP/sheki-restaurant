import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Instagram, Facebook, Send } from "lucide-react";

const navLinks = [
  { id: "about", label: "Haqqımızda" },
  { id: "menu", label: "Menyu" },
  { id: "gallery", label: "Qalereya" },
  { id: "contact", label: "Əlaqə" },
];

export default function Footer() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      data-testid="main-footer"
      className="relative bg-[#0a0604] border-t border-[#C9A227]/15 pt-16 pb-8 overflow-hidden"
    >
      <div className="absolute inset-0 ornament-bg opacity-[0.04] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10"
        >
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C9A227]/40">
                <span className="font-serif text-[#C9A227] text-xl">Ş</span>
              </span>
              <div>
                <div className="font-serif text-2xl text-white">Şəki Restoranı</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A227]/80">
                  Bakı · Badamdar
                </div>
              </div>
            </div>
            <p className="mt-5 text-[#E8D8C8]/70 font-light leading-relaxed max-w-md">
              Şəkidən gələn ənənələrlə, Bakının ürəyində — həqiqi Azərbaycan
              mətbəxinin ən səmimi ünvanı.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C9A227] mb-5">
              Naviqasiya
            </h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    data-testid={`footer-link-${l.id}`}
                    className="text-[#E8D8C8]/80 hover:text-[#C9A227] transition-colors font-light"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C9A227] mb-5">
              Əlaqə
            </h4>
            <ul className="space-y-3 text-[#E8D8C8]/80 font-light">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C9A227] mt-0.5 shrink-0" strokeWidth={1.5} />
                286K, Badamdar Şossesi, Bakı
              </li>
              <li>
                <a
                  href="tel:+994705021383"
                  data-testid="footer-phone"
                  className="flex items-center gap-3 hover:text-[#C9A227] transition-colors"
                >
                  <Phone size={16} className="text-[#C9A227]" strokeWidth={1.5} />
                  070 502 13 83
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, label: "Instagram", href: "#" },
                { Icon: Facebook, label: "Facebook", href: "#" },
                { Icon: Send, label: "Telegram", href: "#" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[#C9A227]/30 flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227]/10 hover:border-[#C9A227] transition"
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="gold-divider my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#E8D8C8]/50">
          <div data-testid="footer-copyright">
            © {new Date().getFullYear()} Şəki Restoranı. Bütün hüquqlar qorunur.
          </div>
          <div className="uppercase tracking-[0.25em]">
            Hazırlandı sevgiylə · Şəki ⟶ Bakı
          </div>
        </div>
      </div>
    </footer>
  );
}
