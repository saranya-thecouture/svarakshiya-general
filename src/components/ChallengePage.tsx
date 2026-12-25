import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  FileDown,
  MapPin,
  Sparkles,
  Video,
} from 'lucide-react';
import {
  CHALLENGE_BONUS_GROUPS,
  CHALLENGE_FAQS,
  CHALLENGE_FORMAT_SUMMARY,
  CHALLENGE_MODULES,
  CHALLENGE_PRICING,
  LEARNING_JOURNEY_STEPS,
} from '../data/challenge';
import { BRAND, platformRoutes } from '../config/platform';
import { TESTIMONIALS } from '../data/testimonials';
import { BodiceDraftWatermark, HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';
import { LotusMedallionDivider, PaisleyCorner, PeacockFlourishMotif } from './HeritageMotifs';

interface ChallengePageProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const IDEAL_LEARNER_GOALS = [
  '“I want to make a kurti to my measurements.”',
  '“I can stitch, but I struggle with armhole or neckline fit.”',
  '“I want a repeatable drafting method for boutique work.”',
] as const;

const STAGE_EXAMPLES = [
  {
    id: 'measure',
    step: '01 Measurements',
    image: '/images/learn-measurements.jpg',
    width: 1024,
    height: 895,
    alt: 'Demonstrating body measurement placement on a dress form',
    caption: 'Confirm landmark points first so shoulder slope and armhole depth stay balanced.',
    label: 'Stage example',
  },
  {
    id: 'draft',
    step: '02 Paper Pattern Draft',
    image: '/images/learn-drafting.jpg',
    width: 1024,
    height: 956,
    alt: 'Mentor drafting a kurti paper pattern on grid paper',
    caption: 'Verify seam allowances and neckline curves on paper before cutting into fabric.',
    label: 'Mentor demonstration',
  },
  {
    id: 'finished',
    step: '03 Finished Kurti Fit',
    image: '/images/learn-custom-fit.jpg',
    width: 1024,
    height: 985,
    alt: 'Finished blue embroidered kurti illustrating balanced shoulder, sleeve, and bodice fit',
    caption: 'Check final shoulder seating, sleeve drape, and neckline finish after pressing.',
    label: 'Garment showcase',
  },
] as const;

export function ChallengePage({ onNavigate }: ChallengePageProps) {
  const [activeModuleId, setActiveModuleId] = useState<string>(CHALLENGE_MODULES[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(CHALLENGE_FAQS[0]?.id ?? null);

  const activeModule =
    CHALLENGE_MODULES.find((m) => m.id === activeModuleId) ?? CHALLENGE_MODULES[0];
  const reviews = TESTIMONIALS.filter((t) => t.featured && t.quote.trim().length > 0);
  const lessonCount = activeModule.lessons.filter((l) => !l.isLiveQa).length;
  const qaCount = activeModule.lessons.filter((l) => l.isLiveQa).length;

  const renderEnrolmentActions = (context: 'hero' | 'final') => {
    const primaryClasses =
      'group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cream px-7 py-3 font-heading text-sm font-bold text-burgundy shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto';
    const secondaryClasses =
      'inline-flex min-h-[44px] items-center justify-center font-heading text-sm font-semibold text-cream underline decoration-gold/80 decoration-2 underline-offset-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';

    return (
      <div
        className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 ${
          context === 'final' ? 'items-center justify-center' : 'items-start'
        }`}
      >
        {platformRoutes.signup && (
          <a href={platformRoutes.signup} className={primaryClasses}>
            Create a student account
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )}
        {platformRoutes.login && (
          <a href={platformRoutes.login} className={secondaryClasses}>
            Already have an account? Log in
          </a>
        )}
      </div>
    );
  };

  return (
    <main className="flex-1">
      {/* 1. Compact Outcome-Led Hero (Primary CTA fully visible at 1536×674) */}
      <section className="heritage-hero-bg relative overflow-hidden text-cream">
        <div className="h-[2px] w-full bg-gold/65" aria-hidden="true" />
        <BodiceDraftWatermark />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-5 pb-9 sm:px-6 sm:pt-6 sm:pb-12 lg:px-8 lg:pt-7 lg:pb-11">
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
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1 font-heading text-[10.5px] font-bold tracking-[0.08em] text-gold uppercase">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{BRAND.name}</span>
              </div>

              <h1 className="mt-3 font-heading text-[1.9rem] leading-[1.12] font-extrabold tracking-tight text-cream sm:text-[2.45rem] lg:text-[2.65rem]">
                21 Day <span className="text-gold">Kurti Mastery</span> Challenge
              </h1>

              <p className="mt-2.5 max-w-xl font-heading text-[15.5px] leading-snug font-semibold text-white sm:text-lg">
                Draft, cut, stitch and finish a kurti using your own measurements.
              </p>

              <p className="mt-2 max-w-xl font-body text-[13.5px] leading-relaxed text-cream/90 sm:text-sm">
                3 weeks • {CHALLENGE_FORMAT_SUMMARY} • Taught by{' '}
                <strong className="font-semibold text-white">{BRAND.mentorName}</strong>.
              </p>

              {/* Public Pricing Display */}
              <div className="mt-4 inline-flex max-w-full flex-col rounded-2xl border border-gold/65 bg-burgundy-hover/90 px-5 py-3 shadow-lg">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-noto text-lg font-medium text-cream/70 line-through">
                    {CHALLENGE_PRICING.strikethroughValue}
                  </span>
                  <span className="font-noto text-3xl font-extrabold text-gold sm:text-[2.25rem]">
                    {CHALLENGE_PRICING.actualPrice}
                  </span>
                </div>
                <span className="mt-0.5 font-noto text-xs text-cream/90">
                  {CHALLENGE_PRICING.bonusCount} bonus resources worth{' '}
                  {CHALLENGE_PRICING.bonusTotalValue} included free
                </span>
              </div>

              <div className="mt-5">{renderEnrolmentActions('hero')}</div>

              <p className="mt-3 max-w-xl font-body text-xs leading-relaxed text-cream/85">
                After signing up on the{' '}
                <strong className="font-semibold text-cream">Svarakshiya Learning Platform</strong>,
                open the Courses tab and click{' '}
                <strong className="font-semibold text-cream">Unlock Course</strong> on the 21 Day
                Kurti Mastery Challenge to purchase it.
              </p>
            </div>

            {/* Right Kurti Showcase Image (accurately attributed, compact height for 1536×674 fit) */}
            <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-[360px]">
              <div className="relative overflow-hidden rounded-[26px] border-2 border-gold/85 bg-burgundy-hover p-2 shadow-2xl">
                <img
                  src="/images/learn-custom-fit.jpg"
                  alt="Finished blue embroidered kurti illustrating balanced bodice, neckline, and sleeve fit"
                  width={1024}
                  height={985}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/4.2] w-full rounded-[19px] object-cover object-top"
                />
                <div className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-1">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[10.5px] font-bold tracking-[0.08em] text-gold uppercase">
                      Finished Kurti Showcase
                    </p>
                    <p className="truncate font-body text-[11px] text-cream/80">
                      Illustrative garment fit example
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
        {/* 2. Ideal Learner — “Is this Challenge right for you?” */}
        <section
          className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8"
          aria-labelledby="ideal-learner-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Is This Right For You?
            </p>
            <h2
              id="ideal-learner-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              Is this Challenge right for you?
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <ul className="mt-7 grid gap-4 md:grid-cols-3">
            {IDEAL_LEARNER_GOALS.map((goal) => (
              <li
                key={goal}
                className="flex items-start gap-3 rounded-2xl border border-gold/55 bg-white p-5 shadow-xs"
              >
                <span
                  className="font-noto mt-0.5 shrink-0 text-base leading-none font-bold text-gold"
                  aria-hidden="true"
                >
                  ✔
                </span>
                <p className="font-heading text-[15px] leading-snug font-semibold text-burgundy">
                  {goal}
                </p>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-5 max-w-3xl text-center font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
            The 3-Hour Masterclass is not a prerequisite. Foundation bonuses include guides on
            sewing tools, body measurements, sewing machine knowledge, and basic stitches.
          </p>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 3. Weekly Outcomes & Interactive Syllabus (#syllabus) */}
        <section
          id="syllabus"
          className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="syllabus-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <PeacockFlourishMotif className="mx-auto mb-2.5 h-10 w-auto text-gold" />
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Three-Week Curriculum
            </p>
            <h2
              id="syllabus-heading"
              className="mt-2 font-heading text-3xl font-bold text-burgundy sm:text-[2.15rem]"
            >
              Your kurti in three weeks
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-3.5 font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {CHALLENGE_FORMAT_SUMMARY}. Start with one tangible milestone per week, then inspect
              all 21 daily entries below.
            </p>
          </div>

          {/* One tangible milestone per week */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {CHALLENGE_MODULES.map((mod) => (
              <div
                key={`milestone-${mod.id}`}
                className="rounded-2xl border border-gold/50 bg-cream-muted/65 px-4 py-3.5"
              >
                <p className="font-heading text-[10.5px] font-bold tracking-[0.08em] text-burgundy uppercase">
                  {mod.weekLabel} • {mod.dayRange}
                </p>
                <p className="mt-1 font-body text-[13.5px] font-semibold leading-snug text-ink">
                  {mod.outcome}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Module Tabs */}
          <div
            className="mt-7 grid gap-2.5 sm:grid-cols-3"
            role="tablist"
            aria-label="21 Day Kurti Mastery Challenge modules"
          >
            {CHALLENGE_MODULES.map((mod) => {
              const selected = mod.id === activeModuleId;
              return (
                <button
                  key={mod.id}
                  id={`syllabus-tab-${mod.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`syllabus-panel-${mod.id}`}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`flex min-h-[60px] cursor-pointer flex-col items-start rounded-2xl border-[1.5px] px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:p-5 ${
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
                    {mod.weekLabel} • {mod.dayRange}
                  </span>
                  <span
                    className={`mt-1 font-heading text-base font-bold ${
                      selected ? 'text-white' : 'text-burgundy'
                    }`}
                  >
                    {mod.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Module Daily Entries — overflow-safe at 360px & 390px */}
          <div
            key={activeModule.id}
            id={`syllabus-panel-${activeModule.id}`}
            role="tabpanel"
            aria-labelledby={`syllabus-tab-${activeModule.id}`}
            className="stage-fade mt-5 overflow-hidden rounded-3xl border-[1.5px] border-gold/65 bg-white p-4 shadow-sm sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gold/35 pb-4">
              <div className="min-w-0">
                <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-ink-muted uppercase">
                  Module {activeModule.number} • {activeModule.dayRange}
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-burgundy sm:text-2xl">
                  {activeModule.title}
                </h3>
                <p className="mt-1 max-w-2xl font-body text-sm text-ink-muted">
                  {activeModule.summary}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-cream-muted px-3.5 py-1.5 font-heading text-xs font-bold text-burgundy">
                {lessonCount} recorded lessons + {qaCount} Zoom Q&amp;A
              </span>
            </div>

            <ol className="mt-5 grid min-w-0 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {activeModule.lessons.map((lesson) => (
                <li
                  key={lesson.day}
                  className={`flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 sm:flex-nowrap sm:px-4 sm:py-3.5 ${
                    lesson.isLiveQa
                      ? 'border-gold bg-burgundy text-cream'
                      : 'border-gold/40 bg-cream/70 text-ink'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-extrabold ${
                        lesson.isLiveQa ? 'bg-gold text-ink' : 'bg-burgundy text-gold'
                      }`}
                    >
                      {String(lesson.day).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-heading text-[10px] font-bold tracking-[0.06em] uppercase ${
                          lesson.isLiveQa ? 'text-gold' : 'text-ink-muted'
                        }`}
                      >
                        Day {lesson.day}
                      </p>
                      <p
                        className={`break-words font-heading text-sm leading-snug font-bold ${
                          lesson.isLiveQa ? 'text-white' : 'text-burgundy'
                        }`}
                      >
                        {lesson.title}
                      </p>
                    </div>
                  </div>

                  {lesson.isLiveQa && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 font-heading text-[10px] font-extrabold text-ink uppercase">
                      <Video className="h-3 w-3 shrink-0" aria-hidden="true" />
                      Zoom Q&amp;A
                    </span>
                  )}

                  {lesson.hasResources && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/60 bg-white px-2.5 py-0.5 font-body text-[10px] font-semibold text-burgundy">
                      <FileDown className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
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

        {/* 4. Learning Journey — “What a week inside the Challenge looks like” */}
        <section
          className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="journey-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Inside The Learning Platform
            </p>
            <h2
              id="journey-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              What a week inside the Challenge looks like
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_JOURNEY_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col rounded-2xl border border-gold/55 bg-white p-5 shadow-xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-burgundy font-heading text-xs font-extrabold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-3.5 font-heading text-base font-bold text-burgundy">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-[13px] leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Mentor Introduction for Direct Instagram/WhatsApp Visitors */}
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
                Guided by {BRAND.mentorName} ({BRAND.mentorInstagramHandle})
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink sm:text-[15px]">
                With 10+ years of experience in pattern making and garment construction, Saranya
                teaches real body measurements, repeatable drafting steps, and common fit
                corrections. Her social channels bring together a 140K+ community of sewing
                learners.
              </p>
            </div>
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 5. Ten Included Bonus Resources (Grouped by Task, Single Worth Statement) */}
        <section
          className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="bonuses-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Included With Enrolment
            </p>
            <h2
              id="bonuses-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              10 bonus resources worth{' '}
              <span className="font-noto">{CHALLENGE_PRICING.bonusTotalValue}</span> included free
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-3 font-body text-sm text-ink-muted">
              Grouped by when each guide or session helps during your three weeks.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CHALLENGE_BONUS_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-gold/55 bg-white p-5 shadow-xs"
              >
                <h3 className="border-b border-gold/30 pb-2.5 font-heading text-sm font-bold tracking-[0.04em] text-burgundy uppercase">
                  {group.title}
                </h3>
                <ul className="mt-3.5 space-y-3">
                  {group.items.map((bonus) => (
                    <li key={bonus.number} className="flex items-start gap-3">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cream-muted font-heading text-xs font-bold text-burgundy">
                        {bonus.number}
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-bold text-burgundy">
                          {bonus.title}
                        </p>
                        {bonus.whenItHelps && (
                          <p className="mt-0.5 font-body text-xs leading-relaxed text-ink-muted">
                            {bonus.whenItHelps}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 6. Project Evidence & Masterclass Learner Feedback */}
        <section
          className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="evidence-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Stage Overview
            </p>
            <h2
              id="evidence-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              From paper pattern to finished kurti
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
            <p className="mt-3 font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
              Illustrative stage examples from mentor-led demonstrations — these photos are not
              presented as a single student’s completed project.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {STAGE_EXAMPLES.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-2xl border border-gold/55 bg-white shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <figcaption className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-xs font-bold text-burgundy">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-cream-muted px-2.5 py-0.5 font-heading text-[10px] font-semibold text-burgundy">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-ink-muted">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* 4 Verbatim Masterclass Reviews (Explicitly Attributed) */}
          <div className="mt-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
                Teaching Quality Feedback
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-burgundy">
                Feedback from 3-Hour Masterclass Attendees
              </h3>
              <p className="mt-2 font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                These verbatim reviews reflect {BRAND.mentorName}&rsquo;s teaching clarity in the
                3-Hour Kurti Pattern Making Masterclass — not completions of the 21-Day Challenge.
              </p>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {reviews.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-gold/60 bg-white p-5 shadow-xs"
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
                    <blockquote className="mt-3 font-body text-[14.5px] leading-relaxed font-medium text-ink">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-gold/30 pt-3">
                    <span className="font-heading text-sm font-bold text-burgundy">
                      {item.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-body text-xs text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      {item.location}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <div className="text-gold">
          <LotusMedallionDivider />
        </div>

        {/* 7. Practical FAQ — “Before you enrol” */}
        <section
          id="faq"
          className="mx-auto max-w-4xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-16 lg:px-8"
          aria-labelledby="faq-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Practical Details
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl"
            >
              Before you enrol
            </h2>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-8 space-y-2.5">
            {CHALLENGE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-gold/55 bg-white shadow-xs"
                >
                  <h3>
                    <button
                      id={`faq-btn-${faq.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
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
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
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

        {/* 8. Final Enrolment Card */}
        <section
          className="mx-auto max-w-6xl px-5 pt-2 pb-16 sm:px-6 sm:pb-20 lg:px-8"
          aria-labelledby="final-enrol-heading"
        >
          <div className="relative overflow-hidden rounded-3xl border-2 border-gold/85 bg-burgundy p-7 text-center text-cream shadow-xl sm:p-11">
            <PaisleyCorner position="top-left" className="h-14 w-14 text-gold/80" />
            <PaisleyCorner position="bottom-right" className="h-14 w-14 text-gold/80" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p
                id="final-enrol-heading"
                className="font-heading text-xs font-bold tracking-[0.14em] text-gold uppercase"
              >
                Svarakshiya Learning Platform
              </p>
              <div className="mt-3 flex flex-wrap items-baseline justify-center gap-4">
                <span className="font-noto text-2xl font-medium text-cream/70 line-through">
                  {CHALLENGE_PRICING.strikethroughValue}
                </span>
                <span className="font-noto text-5xl font-extrabold text-gold sm:text-6xl">
                  {CHALLENGE_PRICING.actualPrice}
                </span>
              </div>
              <p className="mt-3 font-noto text-sm text-cream/90">
                18 recorded lessons + 3 Live Zoom Q&amp;As • 45 days access •{' '}
                {CHALLENGE_PRICING.bonusCount} bonus resources worth{' '}
                {CHALLENGE_PRICING.bonusTotalValue} included free.
              </p>

              <div className="mt-7">{renderEnrolmentActions('final')}</div>

              <p className="mt-4 font-body text-xs text-cream/85">
                After signing up, open the Courses tab and click{' '}
                <strong className="font-semibold text-cream">Unlock Course</strong> to purchase the
                Challenge. Review our{' '}
                <a
                  href="/cancellation-refund-policy"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/cancellation-refund-policy');
                  }}
                  className="font-semibold text-cream underline decoration-gold/80 underline-offset-4 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Cancellation &amp; Refund Policy
                </a>{' '}
                before completing payment.
              </p>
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
