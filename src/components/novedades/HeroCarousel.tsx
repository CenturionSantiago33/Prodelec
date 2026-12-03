"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n";

interface HeroSlide {
  id: number;
  image: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  gradient: string;
  contentMaxWidth: string;
}

export function HeroCarousel() {
  const language = useStore((state) => state.language);
  const t = useTranslation(language);

  const HERO_SLIDES: HeroSlide[] = [
    {
      id: 1,
      image: "/carousel-2.jpg",
      badge: t("news.carousel.s1.badge"),
      title: t("news.carousel.s1.title"),
      description: t("news.carousel.s1.desc"),
      ctaLabel: t("news.carousel.s1.cta"),
      href: "#ultimas-novedades",
      gradient:
        "linear-gradient(90deg, rgba(6,21,32,0.95) 0%, rgba(6,21,32,0.85) 48%, rgba(6,21,32,0.22) 100%)",
      contentMaxWidth: "max-w-xl",
    },
    {
      id: 2,
      image: "/carousel-2.jpg",
      badge: t("news.carousel.s2.badge"),
      title: t("news.carousel.s2.title"),
      description: t("news.carousel.s2.desc"),
      ctaLabel: t("news.carousel.s2.cta"),
      href: "/catalogo-tecnico-prodelec-2026.pdf",
      gradient:
        "linear-gradient(90deg, rgba(6,21,32,0.95) 0%, rgba(6,21,32,0.85) 48%, rgba(6,21,32,0.22) 100%)",
      contentMaxWidth: "max-w-xl",
    },
    {
      id: 3,
      image: "/novedades/carrousel-4-bg.jpg",
      badge: t("news.carousel.s3.badge"),
      title: t("news.carousel.s3.title"),
      description: t("news.carousel.s3.desc"),
      ctaLabel: t("news.carousel.s3.cta"),
      href: "#flyer-abrazaderas-de-reparacion",
      gradient:
        "linear-gradient(90deg, rgba(5,31,64,0.95) 0%, rgba(5,31,64,0.75) 38%, rgba(5,31,64,0.0) 58%)",
      contentMaxWidth: "max-w-md lg:max-w-lg",
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 6500, stopOnInteraction: false }),
  ]);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", onStoreChange);
      emblaApi.on("reInit", onStoreChange);
      return () => {
        emblaApi.off("select", onStoreChange);
        emblaApi.off("reInit", onStoreChange);
      };
    },
    [emblaApi]
  );

  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => (emblaApi ? emblaApi.selectedScrollSnap() : 0),
    () => 0
  );

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  return (
    <div className="relative w-full overflow-hidden bg-navy-950">
      {/* Carrusel */}
      <div className="overflow-hidden w-full" ref={emblaRef}>
        <div className="flex">
          {HERO_SLIDES.map((slide) => {
            const isAnchor = slide.href.startsWith("#");
            const isPdf = slide.href.endsWith(".pdf");

            const ctaButton = (
              <span className="inline-flex items-center gap-3 rounded-full bg-white hover:bg-primary-50 text-navy-950 font-extrabold text-sm sm:text-base lg:text-[18px] px-6 sm:px-8 py-3.5 sm:py-4 shadow-xl transition-all duration-200 group-hover/cta:scale-[1.02] group-hover/cta:shadow-2xl">
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-1" />
              </span>
            );

            return (
              <div className="relative flex-[0_0_100%] min-w-0 bg-navy-950" key={slide.id}>
                <div className="relative w-full max-w-[1752px] mx-auto min-h-[420px] sm:min-h-[480px] lg:aspect-[2/1] lg:max-h-[78vh] flex items-center overflow-hidden">
                  {/* Fondo fotográfico */}
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover object-center select-none"
                  />

                  {/* Degradado de contraste */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: slide.gradient }}
                  />

                  {/* Contenido editorial (-25% en textos, botones en tamaño completo y badge azul corporativo) */}
                  <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 py-14 sm:py-16">
                    <div className={slide.contentMaxWidth}>
                      <span className="inline-flex items-center rounded-full bg-primary-600 text-white px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] shadow-md mb-4 sm:mb-5">
                        {slide.badge}
                      </span>

                      <h2 className="text-2xl sm:text-3xl md:text-[38px] lg:text-[44px] font-heading font-extrabold text-white leading-[1.08] tracking-tight mb-3.5 sm:mb-4">
                        {slide.title}
                      </h2>

                      <p className="text-xs sm:text-sm md:text-[15px] lg:text-[16px] text-slate-200 leading-relaxed mb-6 sm:mb-8">
                        {slide.description}
                      </p>

                      {isAnchor || isPdf ? (
                        <a
                          href={slide.href}
                          target={isPdf ? "_blank" : undefined}
                          rel={isPdf ? "noopener noreferrer" : undefined}
                          className="group/cta inline-block focus:outline-none"
                        >
                          {ctaButton}
                        </a>
                      ) : (
                        <Link
                          href={slide.href}
                          className="group/cta inline-block focus:outline-none"
                        >
                          {ctaButton}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controles: Flechas minimalistas */}
      <div className="absolute bottom-5 right-4 sm:bottom-8 sm:right-10 flex items-center gap-3 z-20">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label={t("common.prev")}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/25 bg-navy-950/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-navy-950 transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label={t("common.next")}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/25 bg-navy-950/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-navy-950 transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Indicadores inferiores */}
      <div className="absolute bottom-6 left-4 sm:bottom-10 sm:left-10 flex gap-2 z-20">
        {HERO_SLIDES.map((_, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => scrollTo(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === selectedIndex ? "w-10 bg-white" : "w-4 bg-white/35 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
