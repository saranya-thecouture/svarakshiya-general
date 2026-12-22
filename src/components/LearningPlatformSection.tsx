import { ArrowRight, BookOpen } from 'lucide-react';
import { CHALLENGE_MODULES, CHALLENGE_PRICING } from '../data/challenge';
import { CHALLENGE_ROUTE, platformRoutes } from '../config/platform';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';
import { LotusMedallionDivider, PaisleyCorner } from './HeritageMotifs';

interface LearningPlatformSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function LearningPlatformSection({ onNavigate }: LearningPlatformSectionProps) {
  const { ref: cardRef, isVisible: cardVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="platform"
      className="heritage-cream-bg relative scroll-mt-24 text-ink"
      aria-labelledby="platform-heading"
    >
      <div className="pt-2 pb-2 text-gold">
        <LotusMedallionDivider />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          ref={cardRef}
          className={`reveal-up relative overflow-hidden rounded-3xl border-2 border-gold/80 bg-burgundy text-cream shadow-[0_28px_64px_-24px_rgba(77,17,42,0.45)] ${
            cardVisible ? 'is-visible' : ''
          }`}
        >
          <PaisleyCorner position="top-left" className="h-14 w-14 text-gold/80" />
          <PaisleyCorner position="bottom-right" className="h-14 w-14 text-gold/80" />

          <div className="relative z-10 grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy, Weekly Outcomes & Actions */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-1 font-heading text-[10.5px] font-bold tracking-[0.06em] text-burgundy uppercase">
                  <span
                    className="pulse-dot inline-block h-2 w-2 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  Inside the Learning Platform
                </span>
              </div>

              <h2
                id="platform-heading"
                className="mt-4 font-heading text-2xl leading-snug font-extrabold text-white sm:text-[2.1rem]"
              >
                21 Day Kurti Mastery Challenge
              </h2>

              <div className="mt-3.5">
                <HeritageRule />
              </div>

              <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-cream/92 sm:text-[15px]">
                Three weeks of guided practice delivered inside the Svarakshiya Learning Platform —
                18 recorded lessons, 3 Live Zoom Q&amp;As, and 45 days of lesson &amp; community
                access.
              </p>

              {/* 3 Concise Weekly Outcomes (replaces full 21-day list & 6-card grid on homepage) */}
              <ol className="mt-5 space-y-2.5">
                {CHALLENGE_MODULES.map((mod) => (
                  <li key={mod.id} className="flex items-start gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gold/20 font-heading text-[11px] font-bold text-gold">
                      {mod.number}
                    </span>
                    <span className="font-body text-sm leading-snug text-cream/95">
                      <strong className="font-semibold text-white">{mod.weekLabel}:</strong>{' '}
                      {mod.outcome}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Public Pricing & Bonus Summary */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <span className="font-noto text-lg font-medium text-cream/70 line-through">
                  {CHALLENGE_PRICING.strikethroughValue}
                </span>
                <span className="font-noto text-3xl font-extrabold text-gold sm:text-4xl">
                  {CHALLENGE_PRICING.actualPrice}
                </span>
                <span className="rounded-full border border-gold/45 bg-burgundy-hover px-3 py-1 font-noto text-[11px] font-semibold text-cream">
                  Includes {CHALLENGE_PRICING.bonusCount} Bonus Resources worth{' '}
                  {CHALLENGE_PRICING.bonusTotalValue} — Free
                </span>
              </div>

              {/* Single Dominant Action on Burgundy: Cream button w/ Burgundy text */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={`${CHALLENGE_ROUTE}#syllabus`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(CHALLENGE_ROUTE, 'syllabus');
                  }}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream px-7 py-3 font-heading text-sm font-bold text-burgundy shadow-md transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  View the full 21-day syllabus
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                {platformRoutes.login && (
                  <a
                    href={platformRoutes.login}
                    className="inline-flex min-h-[44px] items-center font-heading text-sm font-semibold text-cream underline decoration-gold/75 decoration-2 underline-offset-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    Already enrolled? Log in
                  </a>
                )}
              </div>
            </div>

            {/* Right Compact Dashboard Preview */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-gold/55 bg-cream p-5 text-ink shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/35 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                    <span className="font-heading text-xs font-bold tracking-[0.06em] text-burgundy uppercase">
                      Inside Your Dashboard
                    </span>
                  </div>
                  <span className="rounded-full bg-cream-muted px-2.5 py-0.5 font-heading text-[10px] font-bold text-burgundy">
                    3 Weeks • Live Q&amp;As
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {CHALLENGE_MODULES.map((mod) => (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-gold/40 bg-white px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="font-heading text-[10px] font-bold tracking-[0.06em] text-ink-muted uppercase">
                          {mod.weekLabel} • {mod.dayRange}
                        </p>
                        <p className="font-heading text-xs font-bold text-burgundy">{mod.title}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-cream-muted px-2.5 py-1 font-heading text-[10px] font-bold text-burgundy">
                        + Live Q&amp;A
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-dashed border-gold/65 bg-cream-muted/75 p-3">
                  <p className="font-heading text-[10px] font-bold tracking-[0.08em] text-burgundy uppercase">
                    Weekly Community Channels
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['Announcements', 'Challenge', 'Week 1', 'Week 2', 'Week 3'].map((ch) => (
                      <span
                        key={ch}
                        className="rounded-full border border-gold/50 bg-white px-2.5 py-0.5 font-body text-[10.5px] font-semibold text-ink"
                      >
                        # {ch}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
