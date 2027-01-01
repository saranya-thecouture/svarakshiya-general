import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BLOUSE_DAYS,
  BLOUSE_FAQS,
  BLOUSE_JOURNEY_STEPS,
  BLOUSE_MASTERCLASS_META,
  BLOUSE_PROBLEMS,
  BLOUSE_RESOURCES,
  BLOUSE_SUPPORT_BENEFITS,
} from '../data/blouseMasterclass';
import { BLOUSE_MASTERCLASS_ROUTE, BRAND } from '../config/platform';
import { BodiceDraftWatermark, HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';
import { BlouseRegistrationForm } from './BlouseRegistrationForm';
import { ProgramInterestForm } from './ProgramInterestForm';
import { LotusMedallionDivider, PaisleyCorner, PeacockFlourishMotif } from './HeritageMotifs';
import { useWorkshopPrice } from '../hooks/useWorkshopPrice';

interface BlouseMasterclassPageProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const BENEFIT_ICONS = {
  community: Users,
  'mentor-support': MessageCircle,
  recordings: PlayCircle,
} as const;

export function BlouseMasterclassPage({ onNavigate }: BlouseMasterclassPageProps) {
  const [activeDayId, setActiveDayId] = useState<'day-1' | 'day-2'>(BLOUSE_DAYS[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(BLOUSE_FAQS[0]?.id ?? null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const { priceDisplay: livePriceDisplay, registrationMode } = useWorkshopPrice(
    '2-day-blouse-masterclass',
    1999,
    BLOUSE_MASTERCLASS_META.actualPrice,
    'open',
  );

  const takingPayment = registrationMode === 'open';

  const activeDay = BLOUSE_DAYS.find((d) => d.id === activeDayId) ?? BLOUSE_DAYS[0];

  const scrollToRegister = (event?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event?.preventDefault();
    const el = document.getElementById('register');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 450);
  };

  return (
    <main className="flex-1">
      {/* 1. Compact Outcome-Led Hero (Primary CTA fully visible at 1536×674) */}
      <section className="heritage-hero-bg relative overflow-hidden text-cream">
        <div className="h-[2px] w-full bg-gold/65" aria-hidden="true" />
        <BodiceDraftWatermark />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-9 sm:px-6 sm:pt-6 sm:pb-12 lg:px-8 lg:pt-7 lg:pb-11">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1.5 font-heading text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Back to Home
          </a>

          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1 font-heading text-[10.5px] font-bold tracking-[0.07em] text-gold uppercase">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="min-w-0">{BRAND.name}</span>
              </div>

              <h1 className="mt-3 font-heading text-[1.85rem] leading-[1.12] font-extrabold tracking-tight text-cream sm:text-[2.4rem] lg:text-[2.65rem]">
                2-Day Live <span className="text-gold">Blouse Masterclass</span>
              </h1>

              <p className="mt-2 font-heading text-[15.5px] leading-snug font-semibold text-white sm:text-lg">
                {BLOUSE_MASTERCLASS_META.subtitle}
              </p>

              <p className="mt-2 flex items-start gap-2 font-body text-[13px] text-cream/90 sm:items-center sm:text-sm">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold sm:mt-0"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <strong className="font-semibold text-white">
                    {BLOUSE_MASTERCLASS_META.dates}
                  </strong>{' '}
                  • {BLOUSE_MASTERCLASS_META.delivery} ({BLOUSE_MASTERCLASS_META.timeZone}) •{' '}
                  {BLOUSE_MASTERCLASS_META.recordingAccess}
                </span>
              </p>

              {/* Public Fee Display: ₹14,999/- struck-through -> ₹1,999/- */}
              <div className="mt-4 inline-flex max-w-full flex-col rounded-2xl border border-gold/65 bg-burgundy-hover/90 px-5 py-3 shadow-lg">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-noto text-lg font-medium text-cream/70 line-through">
                    {BLOUSE_MASTERCLASS_META.strikethroughValue}
                  </span>
                  <span className="font-noto text-3xl font-extrabold text-gold sm:text-[2.25rem]">
                    {livePriceDisplay}
                  </span>
                </div>
                <span className="mt-0.5 font-body text-xs text-cream/90">
                  Includes Bonus worth{' '}
                  <strong className="font-noto font-bold text-gold">
                    {BLOUSE_MASTERCLASS_META.bonusTotalValue}
                  </strong>{' '}
                  — <strong className="font-semibold text-white">Free</strong> (5 technical
                  resources, 2-Month Learning Community Access &amp; Mentor Support) + 60-day
                  recordings
                </span>
              </div>

              <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <a
                  href="#register"
                  onClick={scrollToRegister}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cream px-7 py-3 font-heading text-sm font-bold text-burgundy shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
                >
                  {takingPayment ? 'Reserve Your Seat' : 'Show Your Interest'}
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#syllabus"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById('syllabus')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center font-heading text-sm font-semibold text-cream underline decoration-gold/80 decoration-2 underline-offset-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  View 2-day syllabus
                </a>
              </div>

              <p className="mt-3 max-w-xl font-body text-xs text-cream/85">
                Taught in <strong className="font-semibold text-cream">Tanglish and English</strong>{' '}
                by {BRAND.mentorName} • Beginner to Advanced • SVARAKSHIYA –{' '}
                {BLOUSE_MASTERCLASS_META.tagline}
              </p>
            </div>

            {/* Right: Burgundy Silk Choli with Gold Zari Showcase */}
            <div className="relative mx-auto w-full min-w-0 max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-[360px]">
              <div className="relative overflow-hidden rounded-[26px] border-2 border-gold/85 bg-burgundy-hover p-2 shadow-2xl">
                <img
                  src={BLOUSE_MASTERCLASS_META.heroImage}
                  alt={BLOUSE_MASTERCLASS_META.heroImageAlt}
                  width={900}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-square w-full rounded-[19px] bg-cream object-cover"
                />
                <div className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-1">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[10.5px] font-bold tracking-[0.08em] text-gold uppercase">
                      Deep Neck • 3-Dart Choli
                    </p>
                    <p className="truncate font-body text-[11px] text-cream/80">
                      Drafting, Cutting &amp; Construction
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

        <div className="border-b border-gold/40 bg-burgundy-hover pt-1">
          <MeasuringTapeDivider opacity="high" />
        </div>
      </section>

      {/* Continuous Warm Silk Cream Body */}
      <div className="heritage-cream-bg text-ink">
        {/* 2. Problems Addressed */}
        <section
          className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8"
          aria-labelledby="blouse-problems-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Masterclass Overview
            </p>
            <h2
              id="blouse-problems-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              Fit problems this masterclass addresses
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-3.5 font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {BLOUSE_MASTERCLASS_META.overview}
            </p>
          </div>

          <ul className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {BLOUSE_PROBLEMS.map((problem) => (
              <li
                key={problem}
                className="flex items-start gap-3 rounded-2xl border border-gold/55 bg-white p-5 shadow-xs"
              >
                <span
                  className="font-noto mt-0.5 shrink-0 text-base leading-none font-bold text-gold"
                  aria-hidden="true"
                >
                  ✔
                </span>
                <p className="font-heading text-[14.5px] leading-snug font-semibold text-burgundy">
                  {problem}
                </p>
              </li>
            ))}
            <li className="flex items-center justify-center rounded-2xl border border-dashed border-gold/75 bg-cream-muted/70 p-5 text-center">
              <p className="font-body text-xs leading-relaxed font-medium text-burgundy sm:text-[13px]">
                No prior experience required — supports <strong>Beginner to Advanced</strong>{' '}
                learners.
              </p>
            </li>
          </ul>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 3. Interactive 2-Day Syllabus (#syllabus) */}
        <section
          id="syllabus"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="blouse-syllabus-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <PeacockFlourishMotif className="mx-auto mb-2.5 h-10 w-auto text-gold" />
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Two-Day Live Curriculum
            </p>
            <h2
              id="blouse-syllabus-heading"
              className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.15rem]"
            >
              What you will learn
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-3.5 font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              Switch between Day 1 and Day 2 to explore all 11 technical topics covered live on Zoom
              on {BLOUSE_MASTERCLASS_META.dates} ({BLOUSE_MASTERCLASS_META.timeZone}).
            </p>
          </div>

          <div
            className="mt-8 grid gap-2.5 sm:grid-cols-2"
            role="tablist"
            aria-label="2-Day Live Blouse Masterclass syllabus days"
          >
            {BLOUSE_DAYS.map((day) => {
              const selected = day.id === activeDayId;
              return (
                <button
                  key={day.id}
                  id={`blouse-tab-${day.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`blouse-panel-${day.id}`}
                  onClick={() => setActiveDayId(day.id)}
                  className={`flex min-h-[60px] cursor-pointer flex-col items-start rounded-2xl border-[1.5px] px-5 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                    selected
                      ? 'border-gold bg-burgundy text-cream shadow-md'
                      : 'border-gold/50 bg-white text-ink hover:border-burgundy/60 hover:bg-cream-muted/40'
                  }`}
                >
                  <span
                    className={`font-heading text-[10.5px] font-bold tracking-[0.08em] uppercase ${
                      selected ? 'text-gold' : 'text-ink-muted'
                    }`}
                  >
                    {day.dayLabel} • {day.items.length} Topics
                  </span>
                  <span
                    className={`mt-1 font-heading text-base font-bold sm:text-lg ${
                      selected ? 'text-white' : 'text-burgundy'
                    }`}
                  >
                    {day.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={activeDay.id}
            id={`blouse-panel-${activeDay.id}`}
            role="tabpanel"
            aria-labelledby={`blouse-tab-${activeDay.id}`}
            className="stage-fade mt-5 overflow-hidden rounded-3xl border-[1.5px] border-gold/65 bg-white p-4 shadow-sm sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gold/35 pb-4">
              <div className="min-w-0">
                <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-ink-muted uppercase">
                  {activeDay.dayLabel} • Live on Zoom ({BLOUSE_MASTERCLASS_META.timeZone})
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-burgundy sm:text-2xl">
                  {activeDay.title}
                </h3>
                <p className="mt-1 max-w-2xl font-body text-sm text-ink-muted">
                  {activeDay.summary}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-cream-muted px-3.5 py-1.5 font-heading text-xs font-bold text-burgundy">
                {activeDay.items.length} Topics
              </span>
            </div>

            <ol className="mt-5 grid min-w-0 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {activeDay.items.map((item) => (
                <li
                  key={item.number}
                  className="flex min-w-0 items-center gap-3 rounded-2xl border border-gold/40 bg-cream/70 px-3.5 py-3 text-ink sm:px-4 sm:py-3.5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-burgundy font-heading text-xs font-extrabold text-gold">
                    {String(item.number).padStart(2, '0')}
                  </span>
                  <p className="min-w-0 flex-1 break-words font-heading text-sm leading-snug font-bold text-burgundy">
                    {item.title}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 4. Student Learning Journey (5 Steps) + Compact Mentor Bio */}
        <section
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="blouse-journey-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              How It Works
            </p>
            <h2
              id="blouse-journey-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              Student learning journey
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BLOUSE_JOURNEY_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col rounded-2xl border border-gold/55 bg-white p-5 shadow-xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-burgundy font-heading text-xs font-extrabold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-3.5 font-heading text-[15px] leading-snug font-bold text-burgundy">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-[12.5px] leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col items-center gap-6 rounded-3xl border border-gold/55 bg-cream-muted/65 p-6 sm:flex-row sm:gap-8 sm:p-8">
            <img
              src="/images/saranya-mentor-navy.jpg"
              alt={`${BRAND.mentorName}, ${BRAND.role}`}
              width={682}
              height={1024}
              loading="lazy"
              decoding="async"
              className="h-44 w-44 shrink-0 rounded-full border-[3px] border-gold object-cover object-center shadow-md sm:h-52 sm:w-52 lg:h-56 lg:w-56"
            />
            <div className="text-center sm:text-left">
              <p className="font-heading text-base font-bold text-burgundy sm:text-lg">
                Taught live by {BRAND.mentorName} ({BRAND.mentorInstagramHandle})
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink sm:text-[15px]">
                With 10+ years of experience in pattern making and garment construction, Saranya
                breaks down technical blouse drafting, contouring, and finishing into clear,
                repeatable steps. Her social channels bring together a 140K+ community of sewing
                learners.
              </p>
            </div>
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 5. Complete Package — Everything Included (NO individual resource prices exposed) */}
        <section
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="blouse-package-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Not Just A Blouse Class
            </p>
            <h2
              id="blouse-package-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              Everything included in your package
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-3 font-body text-sm text-ink-muted">
              <strong className="font-noto font-bold text-burgundy">
                Bonus worth {BLOUSE_MASTERCLASS_META.bonusTotalValue} — Free:
              </strong>{' '}
              5 technical resources, 2-Month Learning Community Access, and WhatsApp Mentor Support
              — plus 60-day recordings bundled with the 2-day live masterclass.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Group 1: 5 Technical Learning Resources */}
            <div className="rounded-3xl border border-gold/60 bg-white p-6 shadow-xs lg:col-span-7">
              <h3 className="border-b border-gold/30 pb-3 font-heading text-sm font-bold tracking-[0.06em] text-burgundy uppercase">
                5 Technical Learning Resources
              </h3>
              <ul className="mt-4 space-y-3.5">
                {BLOUSE_RESOURCES.map((res) => (
                  <li key={res.number} className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cream-muted font-heading text-xs font-bold text-burgundy">
                      {res.number}
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold text-burgundy">{res.title}</p>
                      <p className="mt-0.5 font-body text-xs leading-relaxed text-ink-muted">
                        {res.whenItHelps}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Group 2: Live Support, Community & Replays */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {BLOUSE_SUPPORT_BENEFITS.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.id as keyof typeof BENEFIT_ICONS] ?? PlayCircle;
                return (
                  <div
                    key={benefit.id}
                    className="flex flex-1 flex-col justify-center rounded-2xl border border-gold/55 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/45 bg-cream text-burgundy">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-cream-muted px-3 py-1 font-heading text-[10.5px] font-bold tracking-[0.06em] text-burgundy uppercase">
                        {benefit.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-base font-bold text-burgundy">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 font-body text-xs leading-relaxed text-ink-muted">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Single Bundled Fee Ribbon */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/75 bg-burgundy px-6 py-4 text-cream shadow-md">
            <p className="font-heading text-sm font-semibold text-cream sm:text-[15px]">
              2-Day Live Masterclass +{' '}
              <span className="font-noto text-gold">
                Bonus worth {BLOUSE_MASTERCLASS_META.bonusTotalValue} — Free
              </span>{' '}
              + 60-Day Recordings
            </p>
            <div className="flex items-baseline gap-2.5">
              <span className="font-noto text-base text-cream/70 line-through">
                {BLOUSE_MASTERCLASS_META.strikethroughValue}
              </span>
              <span className="font-noto text-2xl font-extrabold text-gold sm:text-3xl">
                {livePriceDisplay}
              </span>
            </div>
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 6. Practical FAQ — “Before you register” */}
        <section
          id="faq"
          className="mx-auto max-w-4xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="blouse-faq-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Practical Details
            </p>
            <h2
              id="blouse-faq-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-8 space-y-2.5">
            {BLOUSE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-gold/55 bg-white shadow-xs"
                >
                  <h3>
                    <button
                      id={`blouse-faq-btn-${faq.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`blouse-faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left font-heading text-sm font-bold text-burgundy transition-colors hover:bg-cream/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-burgundy sm:text-[15px]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gold transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`blouse-faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`blouse-faq-btn-${faq.id}`}
                      className="border-t border-gold/25 px-5 py-4 font-body text-[13.5px] leading-relaxed text-ink"
                    >
                      <p>{faq.answer}</p>
                      {faq.linkLabel && faq.linkHref && (
                        <p className="mt-2.5">
                          <a
                            href={faq.linkHref}
                            onClick={(event) => {
                              event.preventDefault();
                              onNavigate(faq.linkHref!);
                            }}
                            className="inline-flex min-h-[36px] items-center font-heading text-xs font-semibold text-burgundy underline decoration-gold/80 underline-offset-4 hover:text-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                          >
                            {faq.linkLabel}
                          </a>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. Dedicated Registration Form Section (#register) — Razorpay-ready */}
        <section
          id="register"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-2 pb-16 sm:px-6 sm:pb-20 lg:px-8"
          aria-labelledby="blouse-register-heading"
        >
          <div className="relative overflow-hidden rounded-3xl border-2 border-gold/85 bg-burgundy p-5 text-cream shadow-xl sm:p-8 lg:p-10">
            <PaisleyCorner position="top-left" className="hidden h-14 w-14 text-gold/80 sm:block" />
            <PaisleyCorner
              position="bottom-right"
              className="hidden h-14 w-14 text-gold/80 sm:block"
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Summary Column */}
              <div className="min-w-0 lg:col-span-5">
                <p className="font-heading text-xs font-bold tracking-[0.14em] text-gold uppercase">
                  {takingPayment ? 'Reserve Your Seat' : 'Show Your Interest'}
                </p>
                <h2
                  id="blouse-register-heading"
                  className="mt-2 font-heading text-2xl leading-snug font-extrabold text-white sm:text-3xl"
                >
                  {BLOUSE_MASTERCLASS_META.title}
                </h2>
                <p className="mt-1.5 font-heading text-sm font-semibold text-cream/90">
                  {BLOUSE_MASTERCLASS_META.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-baseline gap-3">
                  <span className="font-noto text-2xl font-medium text-cream/70 line-through">
                    {BLOUSE_MASTERCLASS_META.strikethroughValue}
                  </span>
                  <span className="font-noto text-5xl font-extrabold text-gold sm:text-[3.25rem]">
                    {livePriceDisplay}
                  </span>
                </div>

                {!takingPayment && (
                  <p className="mt-2 font-body text-xs text-cream/80">
                    Usual fee. No payment is taken while registrations are closed.
                  </p>
                )}

                <ul className="mt-5 space-y-2 font-body text-xs leading-relaxed text-cream/90 sm:text-[13px]">
                  <li className="flex items-start gap-2">
                    <span className="font-noto font-bold text-gold" aria-hidden="true">
                      ✔
                    </span>
                    <span>
                      {BLOUSE_MASTERCLASS_META.dates} • {BLOUSE_MASTERCLASS_META.delivery} (
                      {BLOUSE_MASTERCLASS_META.timeZone})
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-noto font-bold text-gold" aria-hidden="true">
                      ✔
                    </span>
                    <span>Taught in {BLOUSE_MASTERCLASS_META.language} • Beginner to Advanced</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-noto font-bold text-gold" aria-hidden="true">
                      ✔
                    </span>
                    <span>
                      <strong className="font-noto font-bold text-gold">
                        Bonus worth {BLOUSE_MASTERCLASS_META.bonusTotalValue} — Free:
                      </strong>{' '}
                      5 technical resources, 2-Month Learning Community Access &amp; Mentor Support
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-noto font-bold text-gold" aria-hidden="true">
                      ✔
                    </span>
                    <span>{BLOUSE_MASTERCLASS_META.recordingAccess}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-noto font-bold text-gold" aria-hidden="true">
                      ✔
                    </span>
                    <span>
                      <strong className="font-semibold text-white">
                        Svarakshiya Learning Platform access
                      </strong>{' '}
                      — after registration you can sign in and work through the course contents,
                      materials and community channels
                    </span>
                  </li>
                </ul>

                <p className="mt-5 font-heading text-xs font-bold tracking-[0.12em] text-gold uppercase">
                  SVARAKSHIYA – {BLOUSE_MASTERCLASS_META.tagline}
                </p>
              </div>

              {/* Right Registration Form Card */}
              <div className="min-w-0 rounded-2xl border border-gold/65 bg-cream p-5 text-ink shadow-xl sm:p-7 lg:col-span-7">
                <h3 className="font-heading text-lg font-bold text-burgundy">
                  {takingPayment ? 'Learner Registration Form' : 'Register Your Interest'}
                </h3>
                {takingPayment ? (
                  <>
                    <p className="mt-1 mb-5 font-body text-xs leading-relaxed text-ink-muted">
                      Enter your details below to reserve your seat and pay securely via Razorpay.
                      Right after payment you also get access to the Svarakshiya Learning Platform,
                      where your course contents and materials are waiting for you.
                    </p>
                    <BlouseRegistrationForm onNavigate={onNavigate} nameInputRef={nameInputRef} />
                  </>
                ) : (
                  <>
                    <p className="mt-1 mb-5 font-body text-xs leading-relaxed text-ink-muted">
                      Registrations for this masterclass are closed. Share your details and we will
                      send you the dates, the booking link and your WhatsApp community invite as
                      soon as the next session is scheduled.
                    </p>
                    <ProgramInterestForm
                      program="2-day-blouse-masterclass"
                      programTitle={BLOUSE_MASTERCLASS_META.title}
                      idPrefix="blouse-interest"
                      source={BLOUSE_MASTERCLASS_ROUTE}
                      onNavigate={onNavigate}
                      nameInputRef={nameInputRef}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="border-t border-gold/40 bg-burgundy-hover pt-1">
        <MeasuringTapeDivider opacity="high" />
      </div>
    </main>
  );
}
