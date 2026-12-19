import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileDown,
  HeadphonesIcon,
  LayoutDashboard,
  MessageSquare,
  PlayCircle,
  Users,
} from 'lucide-react';
import { CHALLENGE_MODULES, CHALLENGE_PRICING, PLATFORM_FEATURES } from '../data/challenge';
import { CHALLENGE_ROUTE, platformRoutes } from '../config/platform';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';
import { LotusMedallionDivider, PaisleyCorner, PeacockFlourishMotif } from './HeritageMotifs';

interface LearningPlatformSectionProps {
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

export function LearningPlatformSection({ onNavigate }: LearningPlatformSectionProps) {
  const { ref: headRef, isVisible: headVisible } = useReveal<HTMLDivElement>();
  const { ref: cardRef, isVisible: cardVisible } = useReveal<HTMLDivElement>();
  const { ref: learnRef, isVisible: learnVisible } = useReveal<HTMLDivElement>();
  const { ref: getRef, isVisible: getVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="platform"
      className="heritage-cream-bg relative scroll-mt-16"
      aria-labelledby="platform-heading"
    >
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
        {/* Section Heading */}
        <div
          ref={headRef}
          className={`reveal-up mx-auto max-w-3xl text-center ${headVisible ? 'is-visible' : ''}`}
        >
          <PeacockFlourishMotif className="mx-auto mb-3 h-11 w-auto text-gold" />
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
            Now Live • Dedicated Student Portal
          </p>
          <h2
            id="platform-heading"
            className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-burgundy sm:text-[2.35rem]"
          >
            Svarakshiya Learning Platform
          </h2>
          <div className="mt-4 flex justify-center">
            <HeritageRule />
          </div>
          <p className="mt-4 font-body text-sm leading-relaxed text-ink-muted sm:text-[15.5px]">
            Your complete digital fashion studio—bringing structured courses, downloadable drafting
            charts, progress tracking, community channels, and live mentor Q&amp;A under one roof.
          </p>
        </div>

        {/* Hero Exposure Card: Flagship Learning Platform Showcase */}
        <div
          ref={cardRef}
          className={`reveal-up relative mt-11 overflow-hidden rounded-3xl border-2 border-gold bg-burgundy text-cream shadow-[0_28px_64px_-24px_rgba(77,17,42,0.45)] ${
            cardVisible ? 'is-visible' : ''
          }`}
        >
          <PaisleyCorner position="top-left" className="h-14 w-14 text-gold" />
          <PaisleyCorner position="bottom-right" className="h-14 w-14 text-gold" />

          <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 font-heading text-[11px] font-extrabold tracking-[0.06em] text-ink uppercase">
                  <span
                    className="pulse-dot inline-block h-2 w-2 rounded-full bg-burgundy"
                    aria-hidden="true"
                  />
                  Platform Live
                </span>
                <span className="rounded-full border border-gold/40 bg-burgundy-hover px-3.5 py-1 font-heading text-[11px] font-bold tracking-[0.06em] text-cream uppercase">
                  Courses • Community • Support
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl leading-snug font-extrabold text-white sm:text-[2rem]">
                Featured Inside: <span className="text-gold">21 Day Kurti Mastery Challenge</span>
              </h3>

              <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-cream/90 sm:text-[15px]">
                A 21-day guided challenge covering kurti measurements, drafting, cutting, stitching,
                and finishing—one lesson a day, with a live mentor Q&amp;A at the end of every
                module.
              </p>

              {/* Public Pricing Callout (₹22,990/- strikethrough -> ₹7,999/-) */}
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

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={CHALLENGE_ROUTE}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(CHALLENGE_ROUTE);
                  }}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-extrabold text-ink shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                >
                  Explore 21-Day Challenge
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                {platformRoutes.login && (
                  <a
                    href={platformRoutes.login}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/45 bg-transparent px-6 py-3.5 font-heading text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                  >
                    Login to Platform
                  </a>
                )}
              </div>
            </div>

            {/* Right Platform Experience Preview Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-gold/55 bg-cream p-5 text-ink shadow-xl">
                <div className="flex items-center justify-between border-b border-gold/35 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-burgundy" aria-hidden="true" />
                    <span className="font-heading text-xs font-bold tracking-[0.06em] text-burgundy uppercase">
                      Inside Your Dashboard
                    </span>
                  </div>
                  <span className="rounded-full bg-cream-muted px-2.5 py-0.5 font-heading text-[10px] font-bold text-burgundy">
                    3 Modules • 21 Days
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {CHALLENGE_MODULES.map((mod) => (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between rounded-xl border border-gold/40 bg-white px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="font-heading text-[10px] font-bold tracking-[0.06em] text-ink-muted uppercase">
                          {mod.dayRange}
                        </p>
                        <p className="truncate font-heading text-xs font-bold text-burgundy">
                          {mod.title}
                        </p>
                      </div>
                      <span className="ml-2 shrink-0 rounded-full bg-cream-muted px-2.5 py-1 font-heading text-[10px] font-bold text-burgundy">
                        {mod.lessons.length} Lessons
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-dashed border-gold/65 bg-cream-muted/75 p-3">
                  <p className="font-heading text-[10px] font-bold tracking-[0.08em] text-burgundy uppercase">
                    Dedicated Community Channels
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

        {/* SUB-SECTION 1: What You Will Learn */}
        <div ref={learnRef} className={`reveal-up mt-20 ${learnVisible ? 'is-visible' : ''}`}>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Structured 21-Day Curriculum
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl">
              What You Will Learn
            </h3>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CHALLENGE_MODULES.map((mod) => (
              <article
                key={mod.id}
                className="flex flex-col rounded-3xl border-[1.5px] border-gold/55 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy font-heading text-base font-extrabold text-gold">
                    {mod.number}
                  </span>
                  <span className="rounded-full border border-gold/55 bg-cream px-3 py-1 font-heading text-[10.5px] font-bold tracking-[0.06em] text-burgundy uppercase">
                    {mod.dayRange}
                  </span>
                </div>

                <h4 className="mt-4 font-heading text-lg font-bold text-burgundy">{mod.title}</h4>
                <p className="mt-2 font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                  {mod.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-gold/30 pt-4">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson.day} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span className="font-body text-xs leading-snug text-ink">
                        <strong className="font-semibold text-burgundy">Day {lesson.day}:</strong>{' '}
                        {lesson.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Delicate Lotus Medallion divider between What You Will Learn & What You Get */}
        <div className="my-16 text-gold">
          <LotusMedallionDivider />
        </div>

        {/* SUB-SECTION 2: What You Get In The Platform */}
        <div ref={getRef} className={`reveal-up ${getVisible ? 'is-visible' : ''}`}>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              Complete Learning Experience
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl">
              What You Get In The Platform
            </h3>
            <div className="mt-3.5 flex justify-center">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_FEATURES.map((item) => {
              const Icon = FEATURE_ICONS[item.id as keyof typeof FEATURE_ICONS] ?? BookOpen;
              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-gold/50 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/50 bg-cream text-burgundy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-cream-muted px-3 py-1 font-heading text-[10px] font-bold tracking-[0.08em] text-burgundy uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="mt-4 font-heading text-base font-bold text-burgundy">
                    {item.title}
                  </h4>
                  <p className="mt-2 font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
