"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Download,
} from "lucide-react";
import { useCatalog } from "@/components/system/CatalogProvider";
import { CLIENTS, COUNTRIES } from "@/data/company";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n";
import { HeroHydraulicWave } from "@/components/home/HeroHydraulicWave";
import { CELESTE_BANDERA } from "@/lib/brand";

// ─── Reveal hook ─────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function Home() {
  const language = useStore((state) => state.language);
  const t = useTranslation(language);

  // Dynamic Slides with translations
  const SLIDES = [
    {
      image: "/carousel-2.jpg",
      label: t("home.hero.slide1"),
    },
    {
      image: "/carousel-3.jpg",
      label: t("home.hero.slide2"),
    },
    {
      image: "/carousel-4.jpg",
      label: t("home.hero.slide3"),
    },
  ];

  // Novedades desde el proveedor (incluye los cambios del admin)
  const { novelties: NOTICIAS } = useCatalog();

  const [slideIndex, setSlideIndex] = useState(0);
  const slideCount = SLIDES.length;
  const nextSlide = useCallback(() => setSlideIndex((i) => (i + 1) % slideCount), [slideCount]);
  const prevSlide = () => setSlideIndex((i) => (i - 1 + slideCount) % slideCount);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Reveal refs
  const revealStats = useReveal();
  const revealEmpresa = useReveal();
  const revealClientes = useReveal();
  const revealNoticias = useReveal();
  const revealPaises = useReveal();

  return (
    <div className="flex flex-col min-h-screen">

      {/* ════════════════════════════════════════════════════
          1. HERO — Fotografía industrial full-viewport
      ════════════════════════════════════════════════════ */}
      <section
        className="relative w-full overflow-hidden bg-navy-950"
        style={{ minHeight: "100dvh", maxHeight: "960px" }}
      >
        {/* Imagen de fondo con transición */}
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: idx === slideIndex ? 1 : 0 }}
            aria-hidden={idx !== slideIndex}
          >
            <img
              src={slide.image}
              alt={slide.label}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}

        {/* Overlay oscuro industrial */}
        <div className="hero-overlay absolute inset-0" />

        {/* Onda Hidráulica Industrial (Transición fluida a la siguiente sección) */}
        <HeroHydraulicWave />

        {/* Borde inferior horizontal */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary-600" />

        {/* Contenido */}
        <div
          className="relative z-10 flex items-center container-corp w-full"
          style={{ minHeight: "inherit", paddingTop: "96px", paddingBottom: "80px" }}
        >
          <div className="max-w-3xl">

            {/* Label industrial + Badge ISO */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-8 h-[2px] bg-accent-400" />
                <span className="industrial-label">
                  {t("home.hero.badge")}
                </span>
              </div>
              <span className="text-white/30 hidden sm:inline">•</span>
              <a
                href="/certificados/PRODELEC-SRL-ISO-9001-2015.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono font-bold uppercase tracking-wider backdrop-blur-xs hover:bg-emerald-500/30 transition-all shadow-xs"
                title={t("home.isoBadgeTitle")}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>{t("home.isoBadge")}</span>
              </a>
            </motion.div>

            {/* Logo PRODELEC con alta visibilidad y Producción Industrial Argentina */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="flex items-center gap-4 sm:gap-5 mb-6"
            >
              <img
                src="/logo-clean.png"
                alt="Logo PRODELEC"
                className="h-16 sm:h-20 md:h-24 w-auto object-contain drop-shadow-xl"
              />
              <div className="flex flex-col justify-center">
                <span className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-[0.12em] text-white leading-none">
                  PRODELEC
                </span>
                <span
                  className="font-heading font-bold uppercase tracking-[0.22em] text-[11px] sm:text-xs md:text-sm mt-1.5"
                  style={{ color: CELESTE_BANDERA }}
                >
                  {t("home.hero.origin")}
                </span>
              </div>
            </motion.div>

            {/* H1 — Headline principal */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="font-heading font-extrabold text-white mb-4 leading-tight"
              style={{ fontSize: "clamp(28px, 4vw, 54px)", letterSpacing: "-0.025em" }}
            >
              {t("home.hero.headline")}
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="text-gray-200 mb-3 font-semibold leading-snug"
              style={{ fontSize: "clamp(17px, 1.8vw, 22px)" }}
            >
              {t("home.hero.subtitle")}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="text-gray-300 mb-8 max-w-2xl"
              style={{ fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: "1.65" }}
            >
              {t("home.hero.desc")}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Link href="/empresa" className="btn-primary-corp">
                {t("home.hero.btnCompany")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/categorias" className="btn-outline-corp">
                {t("home.hero.btnCatalog")}
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] px-[26px] py-[13px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold leading-none transition-colors duration-200 backdrop-blur-sm"
              >
                {t("home.hero.btnContact")}
              </Link>
              <a
                href="/certificados/PRODELEC-SRL-ISO-9001-2015.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] px-[22px] py-[13px] border border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:text-white text-xs font-semibold leading-none transition-colors duration-200 backdrop-blur-sm"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>{t("isoCertPdf")}</span>
              </a>
            </motion.div>

          </div>
        </div>

        {/* Slide indicator + controles */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            className="flex items-center justify-center w-9 h-9 border border-white/20 text-white/60 hover:text-white hover:border-white/50 transition-all"
            aria-label={t("common.prev")}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIndex(i)}
                className={`h-[2px] transition-all duration-300 ${
                  i === slideIndex ? "w-8 bg-white" : "w-4 bg-white/30"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="flex items-center justify-center w-9 h-9 border border-white/20 text-white/60 hover:text-white hover:border-white/50 transition-all"
            aria-label={t("common.next")}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          2. STATS BAR — Indicadores corporativos
      ════════════════════════════════════════════════════ */}
      <div
        ref={revealStats}
        className="reveal bg-primary-700"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="container-corp">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {[
              { num: "40+", label: t("home.stats.experience") },
              { num: "ISO 9001:2015", label: t("home.stats.capacity") },
              { num: "11", label: t("home.stats.certified") },
              { num: "450+", label: t("home.stats.products") },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center py-8 px-4 text-center"
              >
                <span
                  className="font-heading font-black text-white leading-none mb-1"
                  style={{ fontSize: "clamp(26px, 3.2vw, 44px)" }}
                >
                  {stat.num}
                </span>
                <span
                  className="font-heading font-bold text-primary-200 uppercase tracking-widest text-center"
                  style={{ fontSize: "10px" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          3. EMPRESA — Split asimétrico
      ════════════════════════════════════════════════════ */}
      <section ref={revealEmpresa} className="reveal bg-white" style={{ overflow: "hidden" }}>
        <div className="lg:flex">

          {/* Fotografía industrial */}
          <div
            className="relative w-full lg:w-[55%] shrink-0"
            style={{ minHeight: "480px", maxHeight: "640px" }}
          >
            <img
              src="/carousel-1.jpg"
              alt={t("home.hero.imageAlt")}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-24"
              style={{ background: "linear-gradient(to right, transparent, white)" }}
            />
          </div>

          {/* Contenido */}
          <div className="flex flex-col justify-center px-8 py-16 lg:px-16 lg:py-20 lg:w-[45%]">
            <span className="industrial-label mb-3">{t("home.about.eyebrow")}</span>
            <h2
              className="font-heading font-black text-navy-950 mb-5"
              style={{ fontSize: "clamp(26px, 2.8vw, 42px)", letterSpacing: "-0.025em" }}
            >
              {t("home.about.title")}
            </h2>
            <span className="section-rule mb-6" />
            <p
              className="text-gray-600 leading-relaxed mb-8"
              style={{ fontSize: "clamp(14px, 1.2vw, 16px)" }}
            >
              {t("home.about.desc")}
            </p>

            {/* Indicadores inline */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { num: "24/7", label: t("home.about.kpi1") },
                { num: "5", label: t("home.about.kpi2") },
                { num: "BERAZATEGUI", label: t("home.about.kpi3") },
                { num: "ARGENTINA", label: t("home.about.kpi4") },
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-0.5"
                  style={{ borderLeft: "2px solid #1a65b5", paddingLeft: "12px" }}
                >
                  <span
                    className="font-heading font-black text-navy-950 leading-none"
                    style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}
                  >
                    {s.num}
                  </span>
                  <span
                    className="font-heading font-bold text-gray-400 uppercase tracking-widest"
                    style={{ fontSize: "10px" }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <Link href="/empresa" className="btn-primary-corp self-start">
              {t("home.about.btn")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          5. CLIENTES / PRESTATARIAS — Grilla oficial de 10 empresas
      ════════════════════════════════════════════════════ */}
      <section
        ref={revealClientes}
        className="reveal py-16 lg:py-24"
        style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}
      >
        <div className="container-corp">
          <div className="mb-12 text-center">
            <span className="industrial-label mb-3 block">{t("home.clients.eyebrow")}</span>
            <h2
              className="font-heading font-black text-navy-950 mb-3"
              style={{ fontSize: "clamp(22px, 2.8vw, 36px)", letterSpacing: "-0.02em" }}
            >
              {t("home.clients.title")}
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto">
              {t("home.clients.desc")}
            </p>
          </div>

          {/* Grilla 10 logos oficiales en 2 filas de 5 (desktop) y responsive */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            {CLIENTS.map((client, i) => (
              <div
                key={i}
                className="bg-white flex flex-col items-center justify-center p-6 text-center group hover:bg-slate-50 transition-all duration-200 min-h-[170px]"
              >
                <div className="h-16 w-full flex items-center justify-center mb-3 px-3 transition-transform duration-200 group-hover:scale-105">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-12 max-w-[130px] w-auto object-contain transition-all duration-300"
                  />
                </div>
                <span className="font-heading font-extrabold text-navy-950 uppercase tracking-wider text-[11px] group-hover:text-primary-700 transition-colors">
                  {client.name}
                </span>
                <span className="text-slate-500 font-semibold uppercase tracking-wider text-[9px] mt-0.5 leading-tight">
                  {client.fullName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          7. NOVEDADES — Editorial con noticia principal
      ════════════════════════════════════════════════════ */}
      <section ref={revealNoticias} className="reveal bg-white py-20 lg:py-28">
        <div className="container-corp">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="industrial-label mb-3 block">{t("home.news.eyebrow")}</span>
              <h2
                className="font-heading font-black text-navy-950"
                style={{ fontSize: "clamp(28px, 3.5vw, 48px)", letterSpacing: "-0.025em" }}
              >
                {t("home.news.title")}
              </h2>
              <span className="section-rule" />
            </div>
            <Link
              href="/novedades"
              className="mt-6 md:mt-0 flex items-center gap-2 font-heading font-bold text-primary-600 hover:text-primary-700 uppercase tracking-wider text-xs sm:text-sm transition-colors"
            >
              {t("home.news.viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Layout editorial */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">

            {/* Noticia principal */}
            <motion.article
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 group"
            >
              <Link href="/novedades" className="block">
                <div
                  className="relative overflow-hidden rounded-xl"
                  style={{ height: "clamp(280px, 35vw, 420px)" }}
                >
                  <img
                    src={NOTICIAS[0].image}
                    alt={NOTICIAS[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(6,21,32,0.9) 0%, transparent 60%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="bg-primary-600 text-white px-2.5 py-0.5 font-heading font-bold uppercase tracking-widest text-[9px] rounded"
                      >
                        {NOTICIAS[0].category}
                      </span>
                      <span
                        className="text-gray-300 font-bold uppercase tracking-widest text-[10px]"
                      >
                        {NOTICIAS[0].date}
                      </span>
                    </div>
                    <h3
                      className="font-heading font-black text-white group-hover:text-accent-400 transition-colors"
                      style={{ fontSize: "clamp(18px, 2vw, 24px)", letterSpacing: "-0.02em" }}
                    >
                      {NOTICIAS[0].title}
                    </h3>
                  </div>
                </div>
                <div className="py-4 border-b border-gray-200">
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3">
                    {NOTICIAS[0].excerpt}
                  </p>
                  <span className="font-heading font-bold text-primary-600 uppercase tracking-wider text-xs flex items-center gap-1.5 hover:gap-2 transition-all">
                    {t("common.seeMore")} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.article>

            {/* Noticias secundarias */}
            <div className="lg:col-span-5 mt-8 lg:mt-0 flex flex-col justify-between gap-px bg-gray-200 rounded-xl overflow-hidden">
              {NOTICIAS.slice(1).map((news, i) => (
                <motion.article
                  key={news.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white group"
                >
                  <Link href="/novedades" className="flex gap-0 h-full">
                    <div
                      className="relative shrink-0 overflow-hidden"
                      style={{ width: "130px", minHeight: "130px" }}
                    >
                      <img
                        src={news.image}
                        alt={news.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-5 flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className="bg-navy-950 text-white px-2 py-0.5 font-heading font-bold uppercase tracking-widest text-[9px] rounded"
                        >
                          {news.category}
                        </span>
                        <span className="text-gray-400 font-bold uppercase text-[9px]">
                          {news.date}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-navy-950 text-xs sm:text-sm leading-tight mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                        {news.title}
                      </h3>
                      <span className="font-heading font-bold text-primary-600 uppercase tracking-wider flex items-center gap-1 text-[10px]">
                        {t("common.seeMore")} <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          8. PRESENCIA INTERNACIONAL
      ════════════════════════════════════════════════════ */}
      <section
        ref={revealPaises}
        className="reveal py-20 lg:py-28 bg-navy-950"
        style={{ borderTop: "3px solid #1a65b5" }}
      >
        <div className="container-corp">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">

            {/* Copy */}
            <div className="lg:col-span-5 mb-12 lg:mb-0">
              <span className="industrial-label mb-4 block">{t("home.export.eyebrow")}</span>
              <h2
                className="font-heading font-black text-white mb-4"
                style={{ fontSize: "clamp(28px, 3.8vw, 48px)", letterSpacing: "-0.025em" }}
              >
                {t("home.export.title")}
              </h2>
              <span className="block w-12 h-[2px] bg-primary-600 mb-6" />
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-8">
                {t("home.export.desc")}
              </p>
              <Link href="/contacto" className="btn-primary-corp inline-flex text-xs">
                {t("home.cta.btnContact")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Países */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-navy-800 rounded-xl overflow-hidden">
                {COUNTRIES.map((country, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-navy-950 flex flex-col items-center justify-center py-8 px-4 text-center hover:bg-navy-900 transition-colors group"
                  >
                    <span className="text-3xl sm:text-4xl mb-3 group-hover:scale-110 transition-transform block">
                      {country.flag}
                    </span>
                    <span
                      className="font-heading font-bold text-white uppercase tracking-widest text-[11px]"
                    >
                      {country.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Nota corporativa */}
              <div className="mt-6 p-5 bg-navy-900 border-l-[3px] border-primary-600 rounded-r-xl">
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  {t("home.export.desc")}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          9. CTA FINAL — Contacto corporativo
      ════════════════════════════════════════════════════ */}
      <section
        className="bg-primary-700 py-14"
        style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div className="container-corp">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2
                className="font-heading font-black text-white mb-2"
                style={{ fontSize: "clamp(22px, 2.8vw, 36px)", letterSpacing: "-0.02em" }}
              >
                {t("home.cta.title")}
              </h2>
              <p className="text-primary-100 text-xs sm:text-sm">
                {t("home.cta.desc")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contacto" className="btn-outline-corp text-xs">
                {t("home.cta.btnQuote")}
              </Link>
              <Link
                href="/categorias"
                className="btn-primary-corp text-xs"
                style={{ background: "white", color: "#124d8f", borderColor: "white" }}
              >
                {t("home.hero.btnCatalog")}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
