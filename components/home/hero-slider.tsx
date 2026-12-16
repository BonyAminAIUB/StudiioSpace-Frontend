"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import { MOCK_HERO_SLIDES } from "@/lib/mock-data";

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = MOCK_HERO_SLIDES;

  const goTo = useCallback(
    (index: number) => {
      setCurrentSlide((index + slides.length) % slides.length);
    },
    [slides.length]
  );

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  const newLocal = "relative min-h-135 lg:min-h-[620px] flex items-center";
  return (
    <section
      aria-label="Featured Studio Environments"
      className="relative w-full overflow-hidden border-b border-light-outline dark:border-dark-outline bg-dark-surface">
      <div className={newLocal}>
        {/* Slide Images */}
        <div className="absolute inset-0">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-surface-enter ${
                i === currentSlide
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt={s.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* Scrim for text contrast */}
          <div className="absolute inset-0 bg-dark-surface/80 md:bg-transparent md:bg-linear-to-r md:from-dark-surface/95 md:via-dark-surface/85 md:to-dark-surface/45" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-dark-surface-card/90 backdrop-blur-md border border-dark-outline font-label text-label-md text-electric-amber">
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              {slide.eyebrow}
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              {slide.headline}
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface max-w-xl text-pretty">
              {slide.subtext}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#featured-studios"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                Explore Studios
                <ChevronRight className="w-4.5 h-4.5" aria-hidden="true" />
              </a>
              <a
                href="#host-guarantee"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-dark-outline bg-dark-surface-card/70 backdrop-blur-md text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-elevated transition-colors duration-state-change"
              >
                Host Your Space
              </a>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-6 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Slide Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === currentSlide}
                  aria-label={`Slide ${i + 1}: ${slides[i].eyebrow}`}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-state-change ${
                    i === currentSlide
                      ? "w-8 bg-electric-amber"
                      : "w-2.5 bg-dark-on-surface-muted/50 hover:bg-dark-on-surface"
                  }`}
                />
              ))}
            </div>

            {/* Prev/Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => goTo(currentSlide - 1)}
                className="w-10 h-10 rounded-full border border-dark-outline bg-dark-surface-card/80 backdrop-blur-md text-dark-on-surface inline-flex items-center justify-center hover:border-electric-amber transition-colors duration-state-change"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => goTo(currentSlide + 1)}
                className="w-10 h-10 rounded-full border border-dark-outline bg-dark-surface-card/80 backdrop-blur-md text-dark-on-surface inline-flex items-center justify-center hover:border-electric-amber transition-colors duration-state-change"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
