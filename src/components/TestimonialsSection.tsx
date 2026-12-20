import { MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';
import { PeacockFlourishMotif } from './HeritageMotifs';

export function TestimonialsSection() {
  // Mohana Devi's armhole feedback is featured beside #masterclass; avoid repeating it here.
  const reviews = TESTIMONIALS.filter(
    (t) => t.featured && t.quote.trim().length > 0 && t.id !== 'mohana-devi',
  );
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="testimonials"
      className="heritage-cream-bg scroll-mt-24 text-ink"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="stitch-divider" aria-hidden="true" />
      </div>

      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <PeacockFlourishMotif className="mx-auto mb-2.5 h-10 w-auto text-gold" />
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
            Learner Feedback
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.1rem]"
          >
            From 3-Hour Masterclass Attendees
          </h2>
          <div className="mt-3.5 flex justify-center">
            <HeritageRule />
          </div>
          <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
            Verbatim feedback shared by participants who attended the 3-Hour Kurti Pattern Making
            Masterclass.
          </p>
        </div>

        {/* Static grid — no auto-advancement so visitors read at their own pace */}
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {reviews.map((item) => (
            <figure
              key={item.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-gold/60 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-gold/45 bg-cream px-2.5 py-0.5 font-heading text-[10px] font-bold tracking-[0.06em] text-burgundy uppercase">
                    3-Hour Masterclass
                  </span>
                  <span
                    className="font-noto text-sm tracking-[0.06em] text-gold"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {'★'.repeat(item.rating)}
                  </span>
                </div>

                <blockquote className="mt-4 font-body text-[14.5px] leading-relaxed font-medium text-ink">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-5 border-t border-gold/30 pt-3.5">
                <p className="font-heading text-sm font-bold text-burgundy">{item.name}</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-body text-xs text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  {item.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
