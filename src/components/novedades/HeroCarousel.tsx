"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n";

interface HeroSlide {
  id: number;
  image: string;
  alt: string;
  href: string;
  /** Coordenadas porcentuales aproximadas del botón en el arte para dar feedback visual al pasar el mouse */
  ctaBox: { left: string; bottom: string; width: string; height: string };
}

export function HeroCarousel() {
  const language = useStore((state) => state.language);
  const t = useTranslation(language);

  const HERO_SLIDES: HeroSlide[] = [
    {
      id: 1,
      image: "/novedades/carrousel-1.png",
      alt: "Lanzamiento: Nuevos productos — Conocé cada lanzamiento y descargá los flyers",
      href: "#ultimas-novedades",
      ctaBox: { left: "6.4%", bottom: "14.5%", width: "52.5%", height: "11.5%" },
    },
    {
      id: 2,
      image: "/novedades/carrousel-2.png",
      alt: "Catálogo Técnico de Productos — Edición digital 2026 disponible — Descargar catálogo PDF",
      href: "/catalogo-tecnico-prodelec-2026.pdf",
      ctaBox: { left: "6.4%", bottom: "18%", width: "34.2%", height: "11.5%" },
    },
    {
      id: 3,
      image: "/novedades/carrousel-4.jpeg",
      alt: "Novedad: Nuevos largos de abrazaderas de reparación — Conocé las medidas y descargá el flyer",
      href: "#flyer-abrazaderas-de-reparacion",
      ctaBox: { left: "3.5%", bottom: "11.5%", width: "46.8%", height: "11.5%" },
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
            const slideInner = (
              <div className="relative w-full max-w-[1752px] mx-auto aspect-[2/1] max-h-[82vh] flex items-center justify-center">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-full object-contain select-none transition-transform duration-500 group-hover:scale-[1.008]"
                />
                {/* Zona interactiva del botón del banner con feedback hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-full transition-all duration-300 ring-0 group-hover:ring-2 group-hover:ring-sky-300/90 group-hover:bg-sky-400/15 group-hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]"
                  style={slide.ctaBox}
                />
              </div>
            );

            return (
              <div className="relative flex-[0_0_100%] min-w-0 bg-navy-950" key={slide.id}>
                {isAnchor || isPdf ? (
                  <a
                    href={slide.href}
                    target={isPdf ? "_blank" : undefined}
                    rel={isPdf ? "noopener noreferrer" : undefined}
                    aria-label={slide.alt}
                    className="group block w-full cursor-pointer focus:outline-none"
                  >
                    {slideInner}
                  </a>
                ) : (
                  <Link
                    href={slide.href}
                    aria-label={slide.alt}
                    className="group block w-full cursor-pointer focus:outline-none"
                  >
                    {slideInner}
                  </Link>
                )}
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
