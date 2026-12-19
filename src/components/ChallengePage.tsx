import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileDown,
  HeadphonesIcon,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  PlayCircle,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import {
  CHALLENGE_BONUSES,
  CHALLENGE_MODULES,
  CHALLENGE_PRICING,
  PLATFORM_FEATURES,
} from '../data/challenge';
import { BRAND, platformRoutes } from '../config/platform';
import { TESTIMONIALS } from '../data/testimonials';
import { BodiceDraftWatermark, HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';
import { LotusMedallionDivider, PaisleyCorner, PeacockFlourishMotif } from './HeritageMotifs';

interface ChallengePageProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const FEATURE_ICONS = {
  lessons: PlayCircle,
  progress: LayoutDashboard,
  resources: FileDown,
  community: Users,
  messages: MessageSquare,
  support: HeadphonesIcon,
} as const;

export function ChallengePage({ onNavigate }: ChallengePageProps) {
  const [activeModuleId, setActiveModuleId] = useState<string>(CHALLENGE_MODULES[0].id);
  const activeModule =
    CHALLENGE_MODULES.find((m) => m.id === activeModuleId) ?? CHALLENGE_MODULES[0];
  const reviews = TESTIMONIALS.filter((t) => t.featured && t.quote.trim().length > 0);

  return (
    <main className="flex-1">
      {/* 1. Dramatic Royal Burgundy Hero */}
      <section className="heritage-hero-bg relative overflow-hidden text-cream">
        <div className="h-[2px] w-full bg-gold/65" aria-hidden="true" />
        <BodiceDraftWatermark />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-22 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-2 font-heading text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </button>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-1.5 font-heading text-[11px] font-bold tracking-[0.08em] text-gold uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {BRAND.name}
              </div>

              <h1 className="mt-5 font-heading text-[2rem] leading-[1.13] font-extrabold tracking-tight text-cream sm:text-[2.7rem] lg:text-[3rem]">
                21 Day <span className="text-gold">Kurti Mastery</span> Challenge
              </h1>

              <div className="mt-5 flex items-center gap-3">
                <HeritageRule />
                <span className="font-heading text-[10px] font-bold tracking-[0.14em] text-gold/90 uppercase">
                  3 Modules • 21 Daily Lessons
                </span>
              </div>

              <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-cream/90 sm:text-base">
                A 21-day guided challenge covering kurti measurements, drafting, cutting, stitching,
                and finishing — one lesson a day, with a live Q&amp;A at the end of every module.
                Taught directly by <strong className="text-white">{BRAND.mentorName}</strong>.
              </p>

              {/* Public Pricing Display: ₹22,990/- strikethrough -> ₹7,999/- actual */}
              <div className="mt-7 inline-flex flex-col rounded-2xl border border-gold/65 bg-burgundy-hover/90 px-6 py-4 shadow-lg">
                <span className="font-heading text-[10.5px] font-bold tracking-[0.12em] text-gold uppercase">
                  Complete Program + 10 Exclusive Bonuses
                </span>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                  <span className="font-noto text-xl font-medium text-cream/70 line-through">
                    {CHALLENGE_PRICING.strikethroughValue}
                  </span>
                  <span className="font-noto text-4xl font-extrabold text-gold sm:text-[2.65rem]">
                    {CHALLENGE_PRICING.actualPrice}
                  </span>
                </div>
                <span className="mt-1 font-noto text-xs text-cream/85">
                  Includes {CHALLENGE_PRICING.bonusCount} Bonus Resources worth{' '}
                  {CHALLENGE_PRICING.bonusTotalValue} — Free
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {platformRoutes.login && (
                  <a
                    href={platformRoutes.login}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-heading text-sm font-extrabold text-ink shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                  >
                    Login to Learning Platform
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}

                {platformRoutes.signup && (
                  <a
                    href={platformRoutes.signup}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/50 px-6 py-3.5 font-heading text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                  >
                    Create Student Account
                  </a>
                )}
              </div>
            </div>

            {/* Right Kurti Showcase Image (matches PDF Page 6) */}
            <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-3 hidden rounded-[34px] border border-dashed border-gold/55 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[28px] border-2 border-gold bg-burgundy-hover p-2.5 shadow-2xl">
                <img
                  src="/images/learn-custom-fit.jpg"
                  alt="Custom-fit blue embroidered kurti crafted through the 21 Day Kurti Mastery Challenge"
                  width={1024}
                  height={985}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[20px] object-cover object-top"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <div>
                    <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-gold uppercase">
                      Daily Guided Practice
                    </p>
                    <p className="font-body text-xs text-cream/80">
                      From Foundation to Finished Kurti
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

        <div className="border-b border-gold/40 bg-burgundy-hover pt-1">
          <MeasuringTapeDivider opacity="high" />
        </div>
      </section>

      {/* 2. Continuous Warm Silk Cream Body: Curriculum + Platform + Bonuses + Value Equation + Reviews */}
      <div className="heritage-cream-bg text-ink">
        {/* What You Will Learn — Full 21-Day Interactive Curriculum */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <PeacockFlourishMotif className="mx-auto mb-3 h-11 w-auto text-gold" />
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Complete Day-by-Day Syllabus
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.2rem]">
              What You Will Learn
            </h2>
            <div className="mt-4 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-4 font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              Switch between the 3 modules below to explore all 21 daily lessons—each ending with a
              live mentor Q&amp;A session.
            </p>
          </div>

          {/* 3-Module Tabs */}
          <div
            className="mt-10 grid gap-3 sm:grid-cols-3"
            role="tablist"
            aria-label="21 Day Kurti Mastery Challenge modules"
          >
            {CHALLENGE_MODULES.map((mod) => {
              const selected = mod.id === activeModuleId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`flex cursor-pointer flex-col items-start rounded-2xl border-[1.5px] p-5 text-left transition-all duration-200 ${
                    selected
                      ? 'border-gold bg-burgundy text-cream shadow-md'
                      : 'border-gold/50 bg-white text-ink hover:border-burgundy/60 hover:bg-cream-muted/40'
                  }`}
                >
                  <span
                    className={`font-heading text-[11px] font-bold tracking-[0.08em] uppercase ${
                      selected ? 'text-gold' : 'text-ink-muted'
                    }`}
                  >
                    Module {mod.number} • {mod.dayRange}
                  </span>
                  <span
                    className={`mt-1.5 font-heading text-base font-bold sm:text-lg ${
                      selected ? 'text-white' : 'text-burgundy'
                    }`}
                  >
                    {mod.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Module Lesson List */}
          <div
            key={activeModule.id}
            role="tabpanel"
            className="stage-fade mt-6 rounded-3xl border-[1.5px] border-gold/65 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/35 pb-5">
              <div>
                <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-ink-muted uppercase">
                  Module {activeModule.number} • {activeModule.dayRange}
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-burgundy">
                  {activeModule.title}
                </h3>
                <p className="mt-1.5 max-w-2xl font-body text-sm text-ink-muted">
                  {activeModule.summary}
                </p>
              </div>
              <span className="rounded-full bg-cream-muted px-4 py-1.5 font-heading text-xs font-bold text-burgundy">
                {activeModule.lessons.length} Lectures
              </span>
            </div>

            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {activeModule.lessons.map((lesson) => (
                <li
                  key={lesson.day}
                  className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 ${
                    lesson.isLiveQa
                      ? 'border-gold bg-burgundy text-cream'
                      : 'border-gold/40 bg-cream/70 text-ink'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-extrabold ${
                        lesson.isLiveQa ? 'bg-gold text-ink' : 'bg-burgundy text-gold'
                      }`}
                    >
                      {String(lesson.day).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`font-heading text-[10px] font-bold tracking-[0.06em] uppercase ${
                          lesson.isLiveQa ? 'text-gold' : 'text-ink-muted'
                        }`}
                      >
                        Day {lesson.day}
                      </p>
                      <p
                        className={`truncate font-heading text-sm font-bold ${
                          lesson.isLiveQa ? 'text-white' : 'text-burgundy'
                        }`}
                      >
                        {lesson.title}
                      </p>
                    </div>
                  </div>

                  {lesson.isLiveQa && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 font-heading text-[10px] font-extrabold text-ink uppercase">
                      <Video className="h-3 w-3" aria-hidden="true" />
                      Live
                    </span>
                  )}

                  {lesson.hasResources && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/60 bg-white px-2.5 py-0.5 font-body text-[10px] font-semibold text-burgundy">
                      <FileDown className="h-3 w-3 text-gold" aria-hidden="true" />
                      {lesson.hasResources} {lesson.hasResources === 1 ? 'File' : 'Files'}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* What You Get In The Platform */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Built Inside Our Live Portal
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.15rem]">
              What You Get In The Platform
            </h2>
            <div className="mt-4 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_FEATURES.map((item) => {
              const Icon = FEATURE_ICONS[item.id as keyof typeof FEATURE_ICONS] ?? BookOpen;
              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-gold/55 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/50 bg-cream text-burgundy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-cream-muted px-3 py-1 font-heading text-[10px] font-bold tracking-[0.08em] text-burgundy uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-burgundy">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* All 10 Exclusive Bonus Resources (Exact PDF Page 7 Data) */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Included With Enrolment
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.15rem]">
              All 10 Exclusive Bonus Resources
            </h2>
            <div className="mt-4 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* 2x5 Bonus Grid (Plain Numerals 1-10) */}
            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
              {CHALLENGE_BONUSES.map((bonus) => (
                <div
                  key={bonus.number}
                  className="flex items-center gap-4 rounded-2xl border border-gold/55 bg-white px-4 py-3.5 shadow-xs"
                >
                  <span className="font-heading w-8 shrink-0 text-center text-2xl font-extrabold text-burgundy">
                    {bonus.number}
                  </span>
                  <div className="h-9 w-px shrink-0 bg-gold/45" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-burgundy">{bonus.title}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tall Focal Bonus Value Summary Card */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-gold bg-burgundy px-7 py-10 text-center text-cream shadow-lg lg:col-span-4">
              <PaisleyCorner position="top-left" className="h-12 w-12 text-gold" />
              <PaisleyCorner position="bottom-right" className="h-12 w-12 text-gold" />
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-cream/90 uppercase">
                Total Bonus Value
              </p>
              <p className="font-noto mt-4 text-4xl font-extrabold text-gold line-through">
                {CHALLENGE_PRICING.bonusTotalValue}
              </p>
              <span className="mt-6 inline-flex rounded-full bg-gold px-8 py-2.5 font-heading text-sm font-extrabold tracking-[0.08em] text-ink uppercase">
                Free
              </span>
              <p className="mt-5 max-w-xs font-body text-xs leading-relaxed text-cream/85">
                Every bonus resource unlocks automatically alongside your 21-day guided curriculum.
              </p>
            </div>
          </div>
        </section>

        {/* Final Enrolment Callout (Strictly ₹22,990/- strikethrough -> ₹7,999/- actual) */}
        <section className="mx-auto max-w-6xl px-5 pt-2 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border-2 border-gold bg-burgundy p-8 text-center text-cream shadow-xl sm:p-11">
            <PaisleyCorner position="top-left" className="h-14 w-14 text-gold" />
            <PaisleyCorner position="bottom-right" className="h-14 w-14 text-gold" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-gold uppercase">
                Enrol Inside Svarakshiya Learning Platform
              </p>
              <div className="mt-4 flex flex-wrap items-baseline justify-center gap-4">
                <span className="font-noto text-2xl font-medium text-cream/70 line-through">
                  {CHALLENGE_PRICING.strikethroughValue}
                </span>
                <span className="font-noto text-5xl font-extrabold text-gold sm:text-6xl">
                  {CHALLENGE_PRICING.actualPrice}
                </span>
              </div>
              <p className="mt-3 font-body text-sm text-cream/90">
                Complete 21-Day Guided Challenge + All 10 Exclusive Bonus Resources + Community
                Access
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                {platformRoutes.login && (
                  <a
                    href={platformRoutes.login}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 font-heading text-sm font-extrabold text-ink shadow-md transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    Login to Learning Platform
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
                {platformRoutes.signup && (
                  <a
                    href={platformRoutes.signup}
                    className="inline-flex items-center justify-center rounded-full border border-cream/50 px-7 py-3.5 font-heading text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    Sign Up Free
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Verbatim Student Testimonials (PDF Pages 13-15) */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Student Success Stories
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.15rem]">
              Loved by Learners Across India
            </h2>
            <div className="mt-4 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {reviews.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border-[1.5px] border-gold/70 bg-white p-6 shadow-xs"
              >
                <blockquote className="font-heading text-[15px] leading-relaxed font-semibold text-ink">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-gold/35 pt-4">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="font-heading text-sm font-bold text-burgundy">
                      {item.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-body text-xs text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <span
                    className="font-noto text-sm tracking-[0.06em] text-gold"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {'★'.repeat(item.rating)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-gold/40 bg-burgundy-hover pt-1">
        <MeasuringTapeDivider opacity="high" />
      </div>
    </main>
  );
}
