import { ArrowRight } from 'lucide-react';
import { BRAND } from '../config/platform';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';

interface AboutSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="heritage-cream-bg scroll-mt-24 text-ink"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="stitch-divider" aria-hidden="true" />
      </div>

      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="rounded-3xl border border-gold/55 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="grid items-center gap-7 md:grid-cols-12 md:gap-8">
            {/* Compact portrait so Hero remains the sole large portrait */}
            <div className="flex flex-col items-center text-center md:col-span-4 md:items-start md:text-left">
              <div className="flex items-center gap-4">
                <div className="shrink-0 rounded-full border-2 border-dashed border-gold p-1.5">
                  <img
                    src="/images/saranya-mentor-navy.jpg"
                    alt={`${BRAND.mentorName}, ${BRAND.role}`}
                    width={682}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="h-24 w-24 rounded-full object-cover object-top sm:h-28 sm:w-28"
                  />
                </div>
                <div className="min-w-0 text-left">
                  <p className="font-heading text-base font-bold text-burgundy">
                    {BRAND.mentorName}
                  </p>
                  <p className="font-body text-xs font-semibold text-ink-muted">
                    {BRAND.mentorInstagramHandle}
                  </p>
                  <p className="mt-1 font-body text-xs text-ink">10+ years of experience</p>
                  <p className="font-body text-xs font-medium text-ink-muted">
                    140K+ social community
                  </p>
                </div>
              </div>
              <p className="mt-3 font-body text-[11px] leading-relaxed text-ink-muted">
                Community size reflects followers across social platforms, distinct from enrolled
                student counts or program completions.
              </p>
            </div>

            {/* Condensed teaching approach & mission */}
            <div className="md:col-span-8">
              <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
                About Your Mentor
              </p>
              <h2
                id="about-heading"
                className="mt-1.5 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
              >
                Meet {BRAND.mentorName}
              </h2>
              <div className="mt-3">
                <HeritageRule />
              </div>

              <p className="mt-4 font-body text-[14.5px] leading-relaxed text-ink sm:text-[15px]">
                Through <strong className="font-semibold text-burgundy">{BRAND.name}</strong>,
                Saranya teaches practical pattern making grounded in{' '}
                <strong className="font-semibold text-burgundy">real body measurements</strong>,{' '}
                <strong className="font-semibold text-burgundy">repeatable drafting steps</strong>,
                and <strong className="font-semibold text-burgundy">common fit corrections</strong>{' '}
                for armholes, necklines, and sleeves.
              </p>

              <blockquote className="mt-4 rounded-xl border border-dashed border-gold/75 bg-cream px-4 py-3 font-body text-sm font-medium italic text-burgundy">
                “{BRAND.mission}”
              </blockquote>

              <div className="mt-5">
                <a
                  href="/about-us"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/about-us');
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-1.5 font-heading text-sm font-semibold text-burgundy underline decoration-gold/80 decoration-2 underline-offset-4 transition-colors hover:text-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
                >
                  Read Saranya’s full story
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
