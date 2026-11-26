"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/i18n";

export function HeroCarousel() {
  const language = useStore((state) => state.language);
  const t = useTranslation(language);

  const HERO_SLIDES = [
    {
      id: 1,
      image: "/novedades/carrousel-1.png",
    },
    {
      id: 2,
      image: "/novedades/carrousel-2.png",
    },
    {
      id: 3,
      image: "/novedades/carrousel-4.jpeg",
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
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
    <div className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-navy-950">
      {/* Carrusel */}
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {HERO_SLIDES.map((slide) => (
            <div className="relative flex-[0_0_100%] min-w-0 h-full bg-navy-950" key={slide.id}>
              {/* Imagen del carrusel (incluye texto y diseño provistos) */}
              <div
                className="absolute inset-0 bg-center bg-no-repeat bg-contain"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Controles: Flechas minimalistas */}
      <div className="absolute bottom-12 right-6 md:right-12 flex items-center gap-4 z-20">
        <button
          onClick={scrollPrev}
          aria-label={t("common.prev")}
          className="w-12 h-12 rounded-full border border-white/20 bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-navy-950 transition-colors"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={scrollNext}
          aria-label={t("common.next")}
          className="w-12 h-12 rounded-full border border-white/20 bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-navy-950 transition-colors"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Indicadores inferiores */}
      <div className="absolute bottom-12 left-6 md:left-12 flex gap-2 z-20">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollTo(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === selectedIndex ? "w-10 bg-white" : "w-4 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
      
      {/* Gradiente inferior para fusionar con la siguiente sección */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent z-10 pointer-events-none" />
    </div>
  );
}
