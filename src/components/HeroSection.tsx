import { ArrowRight, Award, Compass, Sparkles, Users } from 'lucide-react';
import { BRAND, CHALLENGE_ROUTE } from '../config/platform';
import { useReveal } from '../hooks/useReveal';
import { BodiceDraftWatermark, HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';

interface HeroSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { ref: copyRef, isVisible: copyVisible } = useReveal<HTMLDivElement>({ threshold: 0.05 });
  const { ref: photoRef, isVisible: photoVisible } = useReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section className="heritage-hero-bg relative overflow-hidden text-cream">
      <div className="h-[2px] w-full bg-gold/65" aria-hidden="true" />
      <BodiceDraftWatermark />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-22 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial left column on Royal Burgundy */}
          <div
            ref={copyRef}
            className={`reveal-up lg:col-span-7 ${copyVisible ? 'is-visible' : ''}`}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-4 py-1.5 font-heading text-[11px] font-bold tracking-[0.08em] text-cream uppercase backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {BRAND.name}
            </div>

            <h1 className="mt-6 font-heading text-[2.05rem] leading-[1.13] font-extrabold tracking-tight text-cream sm:text-[2.7rem] lg:text-[3.1rem]">
              Master Pattern Making &amp; <span className="text-gold">Garment Construction</span>{' '}
              with Confidence
            </h1>

            <div className="mt-5 flex items-center gap-3">
              <HeritageRule />
              <span className="font-heading text-[10px] font-bold tracking-[0.14em] text-gold/90 uppercase">
                Couture Atelier Craft
              </span>
            </div>

            <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-cream/90 sm:text-base">
              {BRAND.mission} Learn practical, step-by-step drafting methods taught directly by{' '}
              <strong className="font-semibold text-white">{BRAND.mentorName}</strong>.
            </p>

            {/* Primary CTA leads to flagship 21-Day Challenge; secondary scrolls to Platform */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={CHALLENGE_ROUTE}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(CHALLENGE_ROUTE);
                }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-heading text-sm font-extrabold text-ink shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Explore 21-Day Challenge
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/', 'platform')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-cream/45 bg-transparent px-6 py-3.5 font-heading text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                View Learning Platform
              </button>
            </div>

            {/* Authority proof strip */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-white/[0.07] px-3.5 py-2 backdrop-blur-xs">
                <Award className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-cream">
                  {BRAND.experience}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-white/[0.07] px-3.5 py-2 backdrop-blur-xs">
                <Users className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-cream">
                  {BRAND.community}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-white/[0.07] px-3.5 py-2 backdrop-blur-xs">
                <Compass className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-cream">
                  Step-by-Step Drafting
                </span>
              </div>
            </div>
          </div>

          {/* Right: Saranya Studio Portrait Framed in Antique Gold */}
          <div
            ref={photoRef}
            className={`reveal-scale relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none ${
              photoVisible ? 'is-visible' : ''
            }`}
          >
            <div
              className="pointer-events-none absolute -inset-3 hidden rounded-[34px] border border-dashed border-gold/55 sm:block"
              aria-hidden="true"
            />

            <div className="group relative overflow-hidden rounded-[28px] border-2 border-gold bg-burgundy-hover p-2.5 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-0.5">
              <div className="relative overflow-hidden rounded-[20px]">
                <img
                  src="/images/saranya-blue-saree.jpg"
                  alt="Saranya Rambhilash, Founder and Mentor at Svarakshiya Institute of Fashion Technology, smiling in her warm studio"
                  width={682}
                  height={1024}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:aspect-[4/4.3]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-burgundy/80 via-burgundy/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-2xl border border-gold/70 bg-burgundy/92 px-3.5 py-2.5 text-cream shadow-lg backdrop-blur-xs">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[11px] font-bold tracking-[0.06em] text-gold uppercase">
                      Pattern Making Specialist
                    </p>
                    <p className="truncate font-body text-[11px] text-cream/90">
                      Mentor-led practical instruction
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-gold px-2.5 py-1 font-heading text-[10px] font-extrabold text-ink">
                    10+ YRS
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-gold uppercase">
                    {BRAND.mentorName}
                  </p>
                  <p className="font-body text-xs text-cream/80">
                    Drafting • Measurements • Custom Fit
                  </p>
                </div>
                <span className="font-body text-[11px] font-bold text-gold">
                  {BRAND.mentorHandle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-b border-gold/40 bg-burgundy-hover pt-1">
        <MeasuringTapeDivider opacity="high" />
      </div>
    </section>
  );
}
