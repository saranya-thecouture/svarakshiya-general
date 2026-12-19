import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { BRAND } from '../config/platform';
import { TESTIMONIALS } from '../data/testimonials';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';
import { PaisleyCorner, PeacockFlourishMotif } from './HeritageMotifs';

export function TestimonialsSection() {
  const visibleTestimonials = TESTIMONIALS.filter((t) => t.featured && t.quote.trim().length > 0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { ref: headRef, isVisible: headVisible } = useReveal<HTMLDivElement>();
  const { ref: stageRef, isVisible: stageVisible } = useReveal<HTMLDivElement>();

  const total = visibleTestimonials.length;
  const activeItem = visibleTestimonials[activeIndex] ?? visibleTestimonials[0];
  const stars = '★'.repeat(Math.max(1, Math.min(5, activeItem.rating)));

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="testimonials"
      className="heritage-cream-bg scroll-mt-16 text-ink"
      aria-labelledby="testimonials-heading"
    >
      {/* Delicate gold stitched seam continuing calmly on Cream */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="stitch-divider" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div
          ref={headRef}
          className={`reveal-up flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end ${
            headVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <PeacockFlourishMotif className="mb-2.5 h-10 w-auto text-gold" />
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Student Success Stories
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2.5 font-heading text-3xl font-bold text-burgundy sm:text-[2.2rem]"
            >
              Loved by Learners Across India
            </h2>
            <div className="mt-4">
              <HeritageRule />
            </div>
            <p className="mt-4 font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              Hear directly from participants who attended {BRAND.mentorName}&rsquo;s garment
              construction and kurti pattern-making workshops.
            </p>
          </div>

          <span className="font-body text-xs font-bold text-burgundy">{BRAND.mentorHandle}</span>
        </div>

        {/* Dynamic Featured Story Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className={`reveal-up mt-11 ${stageVisible ? 'is-visible' : ''}`}
        >
          <figure className="relative overflow-hidden rounded-3xl border-2 border-gold bg-white p-7 text-ink shadow-[0_24px_60px_-28px_rgba(77,17,42,0.22)] sm:p-10">
            <PaisleyCorner position="top-right" className="h-14 w-14 text-gold/75" />
            {/* Soft cream-muted editorial quotation mark watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 left-5 font-heading text-[7.5rem] leading-none font-extrabold text-cream-muted select-none sm:text-[9rem]"
            >
              “
            </span>

            <div className="relative z-10 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-gold/55 bg-cream-muted px-3.5 py-1 font-heading text-[10.5px] font-bold tracking-[0.08em] text-burgundy uppercase">
                  Verified Learner Review • {activeIndex + 1} / {total}
                </span>
                <span
                  className="font-noto text-base tracking-[0.12em] text-gold sm:text-lg"
                  aria-label={`${activeItem.rating} out of 5 stars`}
                >
                  {stars}
                </span>
              </div>

              <blockquote
                key={activeItem.id}
                className="stage-fade min-h-[5.5rem] max-w-4xl font-heading text-xl leading-relaxed font-semibold text-ink sm:text-[1.4rem]"
              >
                “{activeItem.quote}”
              </blockquote>

              <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/40 pt-5">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-heading text-base font-bold text-burgundy sm:text-lg">
                      {activeItem.name}
                    </span>
                    {activeItem.role && (
                      <span className="font-body text-xs font-medium text-ink-muted">
                        • {activeItem.role}
                      </span>
                    )}
                  </div>
                  <span className="mt-1 inline-flex items-center gap-1 font-body text-xs font-medium text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {activeItem.location}
                  </span>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-3">
                  <div
                    className="hidden items-center gap-1.5 sm:flex"
                    role="tablist"
                    aria-label="Choose testimonial"
                  >
                    {visibleTestimonials.map((item, idx) => {
                      const isSelected = idx === activeIndex;
                      return (
                        <button
                          key={`dot-${item.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`View testimonial from ${item.name}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                            isSelected ? 'w-6 bg-burgundy' : 'w-2 bg-gold/55 hover:bg-burgundy/60'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/70 bg-cream text-burgundy transition-colors hover:border-burgundy hover:bg-cream-muted"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-burgundy bg-burgundy text-cream transition-colors hover:bg-burgundy-hover"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </figcaption>
            </div>
          </figure>

          {/* Compact Interactive Learner Selector Grid */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTestimonials.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`flex h-full cursor-pointer flex-col justify-between rounded-2xl border-[1.5px] p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-gold bg-white text-ink shadow-md'
                      : 'border-gold/35 bg-cream-muted/75 text-ink hover:-translate-y-0.5 hover:border-gold hover:bg-white'
                  }`}
                >
                  <p className="line-clamp-2 font-body text-xs leading-relaxed text-ink">
                    “{item.quote}”
                  </p>
                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-gold/30 pt-2.5">
                    <div className="min-w-0">
                      <p className="truncate font-heading text-xs font-bold text-burgundy">
                        {item.name}
                      </p>
                      <p className="truncate font-body text-[10.5px] text-ink-muted">
                        {item.location}
                      </p>
                    </div>
                    <span
                      className="font-noto shrink-0 text-[11px] tracking-[0.04em] text-gold"
                      aria-hidden="true"
                    >
                      ★★★★★
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Measuring-tape seam transitioning cleanly into the Royal Burgundy Footer bookend */}
      <div className="border-t border-gold/40 bg-burgundy-hover pt-1">
        <MeasuringTapeDivider opacity="high" />
      </div>
    </section>
  );
}
