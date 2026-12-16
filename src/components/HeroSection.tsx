import { ArrowRight, Award, Sparkles, Users } from 'lucide-react';
import { BRAND, MASTERCLASS_URL } from '../config/platform';

interface HeroSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="drafting-grid-bg relative overflow-hidden border-b border-stone-border/80">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial left column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase shadow-sm font-heading">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {BRAND.name}
            </div>

            <h1 className="mt-6 font-heading text-[2rem] leading-[1.15] font-extrabold tracking-tight text-charcoal sm:text-[2.65rem] lg:text-[3rem]">
              Master Pattern Making &amp;{' '}
              <span className="text-burgundy">Garment Construction</span> with Confidence
            </h1>

            <div className="mt-5">
              <span className="split-bar-light" aria-hidden="true" />
            </div>

            <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-body sm:text-base">
              {BRAND.mission} Learn practical, step-by-step drafting methods taught directly by{' '}
              <strong className="font-semibold text-charcoal">{BRAND.mentorName}</strong>.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={MASTERCLASS_URL}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 font-heading text-sm font-bold text-white shadow-md transition-all hover:bg-burgundy-hover hover:shadow-lg"
              >
                Explore the Masterclass
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/', 'about')}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-burgundy/40 bg-white px-6 py-3.5 font-heading text-sm font-semibold text-burgundy transition-colors hover:border-burgundy hover:bg-blush-bg/40"
              >
                Meet Your Mentor
              </button>
            </div>

            {/* Authority proof strip */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-stone-border bg-white px-3.5 py-2 shadow-xs">
                <Award className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-charcoal">
                  {BRAND.experience}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-stone-border bg-white px-3.5 py-2 shadow-xs">
                <Users className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-charcoal">
                  {BRAND.community}
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Split Photo right column with offset Blush backdrop */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div
              className="absolute -right-2 -bottom-3 h-full w-full rounded-[28px] bg-blush-bg sm:-right-3.5 sm:-bottom-4"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[28px] border border-stone-border bg-white p-2.5 shadow-lg">
              <img
                src="/images/saranya-blue-saree.jpg"
                alt="Saranya Rambhilash, Founder and Mentor at Svarakshiya Institute of Fashion Technology, smiling in her warm studio"
                className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_20%] sm:aspect-[4/4.3]"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-burgundy uppercase">
                    {BRAND.mentorName}
                  </p>
                  <p className="font-body text-xs text-slate-muted">
                    Drafting • Measurements • Custom Fit
                  </p>
                </div>
                <span className="font-body text-[11px] font-bold text-burgundy">
                  {BRAND.mentorHandle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
