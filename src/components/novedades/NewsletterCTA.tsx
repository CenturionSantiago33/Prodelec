"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle2, AlertCircle, ShieldCheck, Loader2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n";

export function NewsletterCTA() {
  const language = useStore((state) => state.language);
  const t = useTranslation(language);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [sector, setSector] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedState, setSubmittedState] = useState<"none" | "created" | "duplicate">("none");

  const SECTORS = [
    t("news.newsletterSector1"),
    t("news.newsletterSector2"),
    t("news.newsletterSector3"),
    t("news.newsletterSector4"),
    t("news.newsletterSector5"),
    t("news.newsletterSector6"),
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, sector, email }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error || t("news.newsletterError"));
        return;
      }

      if (data?.alreadySubscribed) {
        setSubmittedState("duplicate");
      } else {
        setSubmittedState("created");
      }
      setName("");
      setCompany("");
      setSector("");
      setEmail("");
    } catch {
      setError(t("news.newsletterError"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-navy-950 rounded-2xl p-8 md:p-12 overflow-hidden shadow-xl"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-white mb-4 border border-white/10">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white mb-3 leading-tight uppercase tracking-wider">
                {t("news.newsletterTitle")}
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm max-w-md mx-auto lg:mx-0 mb-4 leading-relaxed">
                {t("news.newsletterDesc")}
              </p>
              <div className="inline-flex items-center gap-2 text-[11px] text-sky-300 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>{t("news.newsletterValidationNote")}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedState !== "none" ? (
                <div className="bg-emerald-500/15 border border-emerald-400/30 rounded-xl p-6 text-left space-y-3">
                  <div className="flex items-center gap-2.5 text-emerald-300 font-heading font-bold text-sm uppercase tracking-wider">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>
                      {submittedState === "duplicate"
                        ? t("news.newsletterDuplicateTitle")
                        : t("news.newsletterSuccessTitle")}
                    </span>
                  </div>
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
                    {submittedState === "duplicate"
                      ? t("news.newsletterDuplicateDesc")
                      : t("news.newsletterSuccessDesc")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedState("none")}
                    className="text-xs font-bold text-sky-300 hover:text-white underline underline-offset-4"
                  >
                    {t("news.newsletterAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("news.newsletterNamePlaceholder")}
                      className="w-full h-11 bg-white/10 border border-white/20 rounded-xl px-4 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-primary-400"
                      required
                    />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t("news.newsletterCompanyPlaceholder")}
                      className="w-full h-11 bg-white/10 border border-white/20 rounded-xl px-4 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-primary-400"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full h-11 bg-navy-900 border border-white/20 rounded-xl px-4 text-xs text-white focus:outline-none focus:border-primary-400"
                      required
                    >
                      <option value="" disabled>
                        {t("news.newsletterSectorPlaceholder")}
                      </option>
                      {SECTORS.map((s) => (
                        <option key={s} value={s} className="bg-navy-950 text-white">
                          {s}
                        </option>
                      ))}
                    </select>

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("news.newsletterPlaceholder")}
                      className="w-full h-11 bg-white/10 border border-white/20 rounded-xl px-4 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-primary-400"
                      required
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-xs text-red-300 bg-red-500/15 border border-red-400/30 rounded-lg px-3 py-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-gray-400">
                      {t("news.newsletterPrivacy")}
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 bg-white text-navy-950 font-bold px-6 h-11 rounded-xl hover:bg-primary-500 hover:text-white transition-colors text-xs uppercase tracking-wider shrink-0 disabled:opacity-60"
                    >
                      {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      {submitting ? t("news.newsletterSending") : t("news.newsletterBtn")}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
