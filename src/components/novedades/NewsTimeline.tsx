"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Wrench,
  Layers,
  Droplets,
  Link2,
  Lock,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n";

interface LaunchFlyer {
  id: string;
  date: string;
  badge: string;
  title: string;
  desc: string;
  cover: string;
  pdf: string;
  pdfFilename: string;
  productHref: string;
  productCta?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LAUNCH_FLYERS: LaunchFlyer[] = [
  {
    id: "abrazaderas-de-reparacion",
    date: "2026",
    badge: "Lanzamiento",
    title: "Abrazaderas de Reparación — Nuevos Largos",
    desc: "Ampliamos nuestra línea de abrazaderas de reparación con nuevos largos de 150, 300 y 450 mm para resolver cada intervención en redes de agua sin cortar el suministro.",
    cover: "/novedades/flyers/abrazaderas-de-reparacion.jpg",
    pdf: "/novedades/flyers/abrazaderas-de-reparacion.pdf",
    pdfFilename: "PRODELEC-Flyer-Abrazaderas-de-Reparacion.pdf",
    productHref: "/categorias?categoria=abrazaderas-reparacion",
    productCta: "Ver línea",
    icon: Wrench,
  },
  {
    id: "cepo",
    date: "2026",
    badge: "Nuevo Producto",
    title: "Cepos de Corte y Restricción del Servicio",
    desc: "Solución robusta, práctica y reutilizable hasta 5 veces para redes de agua potable, con sujeción segura, instalación rápida y accionamiento mediante llave especial.",
    cover: "/novedades/flyers/cepo.jpg",
    pdf: "/novedades/flyers/cepo.pdf",
    pdfFilename: "PRODELEC-Flyer-Cepos-de-Corte.pdf",
    productHref: "/productos/cepo-corte-antivandalico",
    icon: Lock,
  },
  {
    id: "cincha-metalica",
    date: "2026",
    badge: "Nuevo Producto",
    title: "Cincha Metálica de Acero Inoxidable",
    desc: "Fijación segura y confiable para collares toma en carga. Desarrollada en acero inoxidable para asegurar sujeción firme, instalación ágil y compatibilidad total con cañerías.",
    cover: "/novedades/flyers/cincha-metalica.jpg",
    pdf: "/novedades/flyers/cincha-metalica.pdf",
    pdfFilename: "PRODELEC-Flyer-Cincha-Metalica.pdf",
    productHref: "/productos/cincha-acero-inoxidable-dn100",
    icon: Link2,
  },
  {
    id: "collar-de-toma-en-carga",
    date: "2026",
    badge: "Nuevo Producto",
    title: "Collar Toma en Carga Plástico",
    desc: "Ejecución de acometidas domiciliarias de agua sin interrumpir el servicio, fabricado en poliamida con fibra de vidrio de alta resistencia y obturación temporal por espátula.",
    cover: "/novedades/flyers/collar-de-toma-en-carga.jpg",
    pdf: "/novedades/flyers/collar-de-toma-en-carga.pdf",
    pdfFilename: "PRODELEC-Flyer-Collar-Toma-en-Carga.pdf",
    productHref: "/productos/collar-toma-en-carga",
    icon: Droplets,
  },
  {
    id: "empalme-de-goma-cloacal",
    date: "2026",
    badge: "Nuevo Producto",
    title: "Empalme de Goma Cloacal",
    desc: "Permite unir o reparar cañerías cloacales de distintos materiales y diámetros (DN100 a DN300) con instalación simple y ajuste preciso mediante abrazaderas de acero inoxidable.",
    cover: "/novedades/flyers/empalme-de-goma-cloacal.jpg",
    pdf: "/novedades/flyers/empalme-de-goma-cloacal.pdf",
    pdfFilename: "PRODELEC-Flyer-Empalme-de-Goma-Cloacal.pdf",
    productHref: "/productos/empalme-de-goma-cloacal",
    icon: Layers,
  },
  {
    id: "marco-y-tapa",
    date: "2026",
    badge: "Nuevo Producto",
    title: "Marco y Tapa Plástico para Calzada y Vereda D400",
    desc: "Acceso seguro a redes cloacales certificado bajo Norma EN 124 Clase D400 (400 kN / 40 Tn): la resistencia del hierro fundido con las ventajas del material compuesto anticorrosivo.",
    cover: "/novedades/flyers/marco-y-tapa.jpg",
    pdf: "/novedades/flyers/marco-y-tapa.pdf",
    pdfFilename: "PRODELEC-Flyer-Marco-y-Tapa-D400.pdf",
    productHref: "/productos/marco-y-tapa-plastico-boca-registro-d400",
    icon: ShieldCheck,
  },
];

export function NewsTimeline() {
  const language = useStore((state) => state.language);
  const t = useTranslation(language);

  return (
    <section
      id="ultimas-novedades"
      className="py-24 bg-white relative scroll-mt-24"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest block mb-2">
            {t("home.news.eyebrow")}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-navy-950 mb-3 tracking-tight uppercase">
            {t("home.news.title")}
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            {t("home.news.desc")}
          </p>
        </div>

        <div className="relative">
          {/* Línea vertical central del timeline */}
          <div className="absolute left-[27px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 via-primary-300 to-transparent opacity-30 hidden md:block" />

          <div className="space-y-16">
            {LAUNCH_FLYERS.map((flyer, i) => {
              const isEven = i % 2 === 0;
              const Icon = flyer.icon;

              return (
                <motion.div
                  key={flyer.id}
                  id={`flyer-${flyer.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`scroll-mt-28 relative flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Bloque de descripción y botones */}
                  <div className="w-full md:w-1/2">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-primary-600 font-mono text-xs font-bold">
                          <Icon className="h-4 w-4" /> {flyer.date}
                        </span>
                        <span className="text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary-50 text-primary-700 border border-primary-100">
                          {flyer.badge}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold font-heading text-navy-950 mb-2 leading-snug">
                        {flyer.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                        {flyer.desc}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/80">
                        <Link
                          href={flyer.productHref}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-950 hover:bg-primary-600 text-white text-xs font-bold transition-colors"
                        >
                          <span>{flyer.productCta ?? t("common.viewProduct")}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={flyer.pdf}
                          download={flyer.pdfFilename}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-navy-950 text-xs font-bold transition-colors"
                        >
                          <Download className="h-3.5 w-3.5 text-primary-600" />
                          <span>Descargar Flyer PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Marcador central del timeline */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-primary-600 items-center justify-center shadow-xs z-10 hidden md:flex">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary-600" />
                  </div>

                  {/* Portada del flyer con marco corporativo y reborde biselado (proporción A4 exacta en cualquier zoom) */}
                  <div className="w-full md:w-1/2 flex justify-center">
                    <a
                      href={flyer.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Ver / descargar flyer PDF — ${flyer.title}`}
                      className="group relative block w-full max-w-[320px] sm:max-w-[360px] p-[3px] rounded-[22px] bg-gradient-to-br from-navy-950 via-primary-600 to-accent-400 shadow-[0_14px_34px_-12px_rgba(6,21,32,0.35)] hover:shadow-[0_22px_44px_-12px_rgba(18,77,143,0.45)] hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="rounded-[19px] bg-slate-100 p-2 sm:p-2.5 ring-1 ring-inset ring-white/80">
                        <div className="relative w-full aspect-[990/1400] rounded-[12px] overflow-hidden bg-white border border-slate-300/80 shadow-inner">
                          <img
                            src={flyer.cover}
                            alt={`Portada flyer ${flyer.title}`}
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                          <div className="pointer-events-none absolute inset-0 rounded-[12px] ring-1 ring-inset ring-navy-950/10" />
                        </div>
                      </div>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
