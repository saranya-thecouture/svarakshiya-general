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

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-18">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial left column on Royal Burgundy — both program actions immediately visible on mobile */}
          <div
            ref={copyRef}
            className={`reveal-up min-w-0 lg:col-span-7 ${copyVisible ? 'is-visible' : ''}`}
          >
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1.5 font-heading text-[10.5px] font-bold tracking-[0.07em] text-cream uppercase sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span className="min-w-0">{BRAND.name}</span>
            </div>

            <h1 className="mt-4 font-heading text-[1.72rem] leading-[1.15] font-extrabold tracking-tight text-cream sm:mt-5 sm:text-[2.65rem] lg:text-[3rem]">
              Learn to draft and stitch a <span className="text-gold">kurti</span> to your
              measurements
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <HeritageRule />
              <span className="font-heading text-[10px] font-bold tracking-[0.14em] text-gold uppercase">
                Two Paths • One Mentor
              </span>
            </div>

            <p className="mt-4 max-w-xl font-body text-[15px] leading-relaxed text-cream/95 sm:text-base">
              Start with a 3-hour live drafting workshop, or make a complete kurti through 21 days
              of guided practice with{' '}
              <strong className="font-semibold text-white">{BRAND.mentorName}</strong>.
            </p>

            {/* Primary CTA: cream button w/ burgundy text; Secondary: legible cream link */}
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <a
                href={CHALLENGE_ROUTE}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(CHALLENGE_ROUTE);
                }}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream px-7 py-3 font-heading text-sm font-bold text-burgundy shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Explore the 21-Day Challenge
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/#masterclass"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/', 'masterclass');
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 font-heading text-sm font-semibold text-cream underline decoration-gold/80 decoration-2 underline-offset-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:justify-start"
              >
                Explore the 3-Hour Masterclass
              </a>
            </div>

            {/* Concise trust signals */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-white/[0.07] px-3 py-1.5">
                <Award className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-cream">
                  {BRAND.experience}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-white/[0.07] px-3 py-1.5">
                <Users className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-cream">
                  140K+ social community
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-white/[0.07] px-3 py-1.5">
                <Compass className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-cream">
                  Direct mentor guidance
                </span>
              </div>
            </div>
          </div>

          {/* Right: Saranya Studio Portrait Framed in Antique Gold */}
          <div
            ref={photoRef}
            className={`reveal-scale relative mx-auto w-full min-w-0 max-w-sm lg:col-span-5 lg:max-w-none ${
              photoVisible ? 'is-visible' : ''
            }`}
          >
            <div
              className="pointer-events-none absolute -inset-3 hidden rounded-[34px] border border-dashed border-gold/50 sm:block"
              aria-hidden="true"
            />

            <div className="group relative overflow-hidden rounded-[28px] border-2 border-gold/85 bg-burgundy-hover p-2.5 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.55)]">
              <div className="relative overflow-hidden rounded-[20px]">
                <img
                  src="/images/saranya-blue-saree.jpg"
                  alt="Saranya Rambhilash, Founder and Mentor at Svarakshiya Institute of Fashion Technology, smiling in her studio"
                  width={682}
                  height={1024}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/4.6] w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:aspect-[4/4.2]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-burgundy/80 via-burgundy/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-2xl border border-gold/65 bg-burgundy/92 px-3.5 py-2 text-cream shadow-lg">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[11px] font-bold tracking-[0.06em] text-gold uppercase">
                      Pattern Making Specialist
                    </p>
                    <p className="truncate font-body text-[11px] text-cream/90">
                      Mentor-led practical instruction
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream px-2.5 py-1 font-heading text-[10px] font-extrabold text-burgundy">
                    10+ YRS
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-1">
                <div className="min-w-0">
                  <p className="truncate font-heading text-[11px] font-bold tracking-[0.08em] text-gold uppercase">
                    {BRAND.mentorName}
                  </p>
                  <p className="truncate font-body text-xs text-cream/85">
                    Drafting • Measurements • Custom Fit
                  </p>
                </div>
                <span className="shrink-0 font-body text-[11px] font-semibold text-cream/90">
                  {BRAND.mentorInstagramHandle}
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
