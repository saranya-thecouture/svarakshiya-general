import { MapPin } from 'lucide-react';
import { BRAND } from '../config/platform';
import { TESTIMONIALS } from '../data/testimonials';

export function TestimonialsSection() {
  const visibleTestimonials = TESTIMONIALS.filter((t) => t.featured && t.quote.trim().length > 0);

  return (
    <section
      id="testimonials"
      className="scroll-mt-16 bg-forest py-16 text-white sm:py-22"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-gold uppercase">
              Student Success Stories
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2.5 font-heading text-3xl font-bold text-white sm:text-[2.15rem]"
            >
              Loved by Learners Across India
            </h2>
            <div className="mt-4">
              <span className="split-bar-dark" aria-hidden="true" />
            </div>
            <p className="mt-4 font-body text-sm leading-relaxed text-mint/95 sm:text-[15px]">
              Hear directly from participants who attended {BRAND.mentorName}&rsquo;s garment
              construction and kurti pattern-making workshops.
            </p>
          </div>
          <span className="font-body text-xs font-bold text-gold">{BRAND.mentorHandle}</span>
        </div>

        {/* Rulebook Section 4.8 Testimonial Cards: #FFFFFF fill + #FCD34D 1.5px border */}
        <div className="mt-11 grid gap-6 md:grid-cols-2">
          {visibleTestimonials.map((item) => {
            const stars = '★'.repeat(Math.max(1, Math.min(5, item.rating)));
            return (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border-[1.5px] border-gold bg-white p-6 shadow-lg sm:p-7"
              >
                <blockquote className="font-heading text-[15px] leading-relaxed font-semibold text-slate-quote sm:text-base">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-border pt-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-heading text-sm font-bold text-burgundy">
                      {item.name}
                    </span>
                    {item.role && (
                      <span className="font-body text-xs font-medium text-slate-muted">
                        • {item.role}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-body text-xs font-medium text-slate-muted">
                      <MapPin className="h-3.5 w-3.5 text-burgundy/80" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>

                  <span
                    className="font-noto text-sm tracking-[0.08em] text-amber"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {stars}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
