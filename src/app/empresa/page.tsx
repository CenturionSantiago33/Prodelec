"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { RefreshCw, Handshake, Truck, Leaf, ShieldCheck, Download, ArrowRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n/translations";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function EmpresaPage() {
  const language = useStore(state => state.language);
  const t = useTranslation(language);

  return (
    <div className="min-h-screen bg-sky-50/50 pt-[80px] font-sans">
      {/* ── HERO INSTITUCIONAL ── */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-primary-600/10 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electric/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-electric/10 border border-electric/30 px-4 py-1.5 text-xs font-extrabold text-electric uppercase tracking-widest mb-6">
              <span className="flex h-2 w-2 rounded-full bg-electric" />
              {t("empresaYears")}
            </div>
            <h1 className="text-4xl lg:text-6xl font-heading font-extrabold mb-6 tracking-tight leading-tight">
              {t("empresaHeroTitle")}
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed font-medium max-w-3xl">
              {t("empresaHeroDesc")}
            </p>
            <p className="text-base sm:text-lg text-sky-300 leading-relaxed font-semibold max-w-3xl mt-4">
              {t("home.hero.desc")}
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-10 h-16">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,32 C360,68 720,4 1080,34 C1260,48 1380,44 1440,36 L1440,80 L0,80 Z" className="fill-white/25" />
            <path d="M0,48 C360,80 720,16 1080,48 C1260,64 1380,56 1440,48 L1440,80 L0,80 Z" className="fill-white" />
          </svg>
        </div>
      </section>

      {/* ── NUESTROS FUNDADORES ── */}
      <section className="py-16 lg:py-24 bg-white relative z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Foto de los fundadores */}
            <div className="lg:col-span-6">
              <figure>
                <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-100 bg-white">
                  <img
                    src="/empresa/fundadores.jpg?v=2"
                    alt={t("empresa.founders.caption")}
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm italic text-gray-600">
                  {t("empresa.founders.caption")}
                </figcaption>
              </figure>
            </div>

            {/* Texto institucional */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-navy-950 tracking-tight">
                {t("empresa.founders.title")}
              </h2>
              <div className="w-16 h-[3px] bg-accent-400 rounded-full mt-4 mb-7" />
              <div className="space-y-5 text-gray-700 text-base sm:text-[17px] leading-relaxed">
                <p>{t("empresa.founders.p1")}</p>
                <p>
                  {t("empresa.founders.p2")}{" "}
                  <strong className="font-bold text-navy-950">
                    {t("empresa.founders.p2Bold")}
                  </strong>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PILARES ── */}
      <section className="py-20 relative z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: RefreshCw, title: t("empresaPillar1Title"), desc: t("empresaPillar1Desc"), bg: "from-blue-500 to-electric" },
              { icon: Handshake, title: t("empresaPillar2Title"), desc: t("empresaPillar2Desc"), bg: "from-sky-500 to-blue-600" },
              { icon: Truck, title: t("empresaPillar3Title"), desc: t("empresaPillar3Desc"), bg: "from-teal-500 to-emerald-600" },
              { icon: Leaf, title: t("empresaPillar4Title"), desc: t("empresaPillar4Desc"), bg: "from-cyan-500 to-blue-500" }
            ].map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-xl shadow-sky-950/5 border border-sky-100 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${val.bg} flex items-center justify-center mb-6 text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <val.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-heading font-extrabold text-navy-950 mb-3">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALIDAD CERTIFICADA Y HOMOLOGACIONES ── */}
      <section id="certificaciones" className="py-24 bg-white border-y border-sky-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mb-14">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-navy-950 tracking-tight">
              {t("empresa.cert.title")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-sky-50/70 border border-sky-100 rounded-3xl p-8 md:p-10 shadow-lg shadow-sky-950/5 flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-navy-950 text-electric flex items-center justify-center mb-6 shadow-lg">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-navy-950 mb-2">
                {t("empresa.cert.isoTitle")}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                {t("empresa.cert.isoDesc")}
              </p>
              <div className="mt-auto">
                <a
                  href="/certificados/PRODELEC-SRL-ISO-9001-2015.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-navy-950 hover:bg-primary-600 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg"
                >
                  <Download className="h-4 w-4" />
                  {t("empresa.cert.btnDownload")}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white border border-sky-100 rounded-3xl p-8 md:p-10 shadow-lg shadow-sky-950/5"
            >
              <div className="w-14 h-14 rounded-2xl bg-electric/10 text-primary-600 flex items-center justify-center mb-6">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-navy-950 mb-3">
                {t("empresa.cert.homologTitle")}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                {t("empresa.cert.homologDesc")}
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t("empresa.cert.homologNote")}
              </p>
            </motion.div>
          </div>

          <div className="mt-14 flex justify-center">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-primary-500 to-electric text-navy-950 font-extrabold text-base uppercase tracking-wider shadow-xl shadow-electric/20 hover:scale-105 transition-all"
            >
              {t("home.hero.btnContact")} <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
