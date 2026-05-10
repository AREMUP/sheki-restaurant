import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Phone, MapPin, Clock, Send, Loader2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const initialForm = {
  name: "",
  phone: "",
  guests: 2,
  date: "",
  time: "19:00",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error("Zəhmət olmasa bütün vacib sahələri doldurun.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/reservations`, {
        ...form,
        guests: Number(form.guests),
      });
      toast.success("Rezervasiyanız qəbul edildi! Tezliklə sizinlə əlaqə saxlayacağıq.");
      setForm(initialForm);
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        "Rezervasiya göndərilə bilmədi. Xahiş edirik zəng edin: 070 502 13 83.";
      toast.error(typeof msg === "string" ? msg : "Xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 bg-[#0f0805]"
    >
      <div className="absolute inset-0 ornament-bg opacity-[0.05] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label">Əlaqə & Rezervasiya</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4 font-light tracking-tight">
            Süfrəmizdə sizi <span className="italic text-[#C9A227]">gözləyirik</span>
          </h2>
          <div className="gold-divider mt-6 w-32 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Info + Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-card p-8 md:p-10"
          >
            <h3 className="font-serif text-2xl md:text-3xl text-white mb-6 font-normal">
              Yer ayırtın
            </h3>

            <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-1">
                <label className="text-xs uppercase tracking-[0.2em] text-[#C9A227]/80 mb-2 block">
                  Ad
                </label>
                <input
                  type="text"
                  required
                  data-testid="reservation-name"
                  placeholder="Adınız"
                  className="input-field"
                  value={form.name}
                  onChange={update("name")}
                />
              </div>
              <div className="md:col-span-1">
                <label className="text-xs uppercase tracking-[0.2em] text-[#C9A227]/80 mb-2 block">
                  Telefon
                </label>
                <input
                  type="tel"
                  required
                  data-testid="reservation-phone"
                  placeholder="+994 ..."
                  className="input-field"
                  value={form.phone}
                  onChange={update("phone")}
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-[#C9A227]/80 mb-2 block">
                  Tarix
                </label>
                <input
                  type="date"
                  required
                  data-testid="reservation-date"
                  className="input-field"
                  value={form.date}
                  onChange={update("date")}
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-[#C9A227]/80 mb-2 block">
                  Saat
                </label>
                <input
                  type="time"
                  required
                  data-testid="reservation-time"
                  className="input-field"
                  value={form.time}
                  onChange={update("time")}
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-[#C9A227]/80 mb-2 block">
                  Qonaq sayı
                </label>
                <select
                  data-testid="reservation-guests"
                  className="input-field appearance-none cursor-pointer"
                  value={form.guests}
                  onChange={update("guests")}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                    <option key={n} value={n} className="bg-[#2B1B12]">
                      {n} nəfər
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <a
                  href="tel:+994705021383"
                  data-testid="contact-call-button"
                  className="btn-outline w-full text-center inline-flex items-center justify-center gap-2 text-sm"
                >
                  <Phone size={16} /> Zəng et
                </a>
              </div>

              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.2em] text-[#C9A227]/80 mb-2 block">
                  Qeyd (istəyə bağlı)
                </label>
                <textarea
                  rows={3}
                  data-testid="reservation-message"
                  className="input-field resize-none"
                  placeholder="Xüsusi istəkləriniz..."
                  value={form.message}
                  onChange={update("message")}
                />
              </div>

              <div className="md:col-span-2 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  data-testid="reservation-submit"
                  className="btn-primary w-full md:w-auto inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Göndərilir...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Rezervasiyanı təsdiqlə
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="glass-card p-6 md:p-7 space-y-5">
              <div className="flex items-start gap-4" data-testid="contact-address">
                <div className="w-11 h-11 rounded-full border border-[#C9A227]/40 flex items-center justify-center shrink-0 mt-1">
                  <MapPin size={18} className="text-[#C9A227]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[#C9A227]/80">
                    Ünvan
                  </div>
                  <div className="text-white font-light mt-1">
                    286K, Badamdar Şossesi, Bakı
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4" data-testid="contact-phone">
                <div className="w-11 h-11 rounded-full border border-[#C9A227]/40 flex items-center justify-center shrink-0 mt-1">
                  <Phone size={18} className="text-[#C9A227]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[#C9A227]/80">
                    Telefon
                  </div>
                  <a
                    href="tel:+994705021383"
                    className="text-white font-light mt-1 block hover:text-[#C9A227] transition-colors"
                  >
                    070 502 13 83
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4" data-testid="contact-hours">
                <div className="w-11 h-11 rounded-full border border-[#C9A227]/40 flex items-center justify-center shrink-0 mt-1">
                  <Clock size={18} className="text-[#C9A227]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[#C9A227]/80">
                    İş saatları
                  </div>
                  <div className="text-white font-light mt-1 space-y-1">
                    <div>Bazar ertəsi – Cümə: 11:00 – 23:00</div>
                    <div>Şənbə – Bazar: 10:00 – 24:00</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#C9A227]/20 h-72 md:h-80">
              <iframe
                title="Şəki Restoranı xəritədə"
                data-testid="contact-map"
                src="https://www.google.com/maps?q=286K%2C+Badamdar+Şossesi%2C+Bak%C4%B1&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.4) contrast(1.05)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
