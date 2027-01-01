import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Gift,
  Sparkles,
  Video,
} from 'lucide-react';
import { BRAND, MASTERCLASS_ROUTE } from '../config/platform';
import { MASTERCLASS_BONUSES } from '../data/challenge';
import {
  KURTI_MASTERCLASS_FAQS,
  KURTI_MASTERCLASS_META,
  KURTI_MASTERCLASS_OUTCOMES,
  KURTI_MASTERCLASS_STAGES,
} from '../data/kurtiMasterclass';
import { TESTIMONIALS } from '../data/testimonials';
import { BodiceDraftWatermark, HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';
import { LotusMedallionDivider, PaisleyCorner, PeacockFlourishMotif } from './HeritageMotifs';
import { ProgramInterestForm } from './ProgramInterestForm';
import { ProgramRegistrationForm } from './ProgramRegistrationForm';
import { useWorkshopPrice } from '../hooks/useWorkshopPrice';

interface KurtiMasterclassPageProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function KurtiMasterclassPage({ onNavigate }: KurtiMasterclassPageProps) {
  const [activeStageId, setActiveStageId] = useState<'measurements' | 'drafting' | 'custom-fit'>(
    'drafting',
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(KURTI_MASTERCLASS_FAQS[0]?.id ?? null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const { priceDisplay: livePriceDisplay, registrationMode } = useWorkshopPrice(
    '3-hour-kurti-masterclass',
    KURTI_MASTERCLASS_META.amountInr,
    KURTI_MASTERCLASS_META.priceDisplay,
    'closed',
  );

  const takingPayment = registrationMode === 'open';

  const activeStage =
    KURTI_MASTERCLASS_STAGES.find((s) => s.id === activeStageId) ?? KURTI_MASTERCLASS_STAGES[1];

  const scrollToRegister = (event?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event?.preventDefault();
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 450);
  };

  return (
    <main className="flex-1">
      {/* 1. Hero */}
      <section className="heritage-hero-bg relative overflow-hidden text-cream">
        <div className="h-[2px] w-full bg-gold/65" aria-hidden="true" />
        <BodiceDraftWatermark />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-10 sm:px-6 sm:pt-6 sm:pb-12 lg:px-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1.5 font-heading text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Back to Home
          </a>

          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1 font-heading text-[10.5px] font-bold tracking-[0.07em] text-gold uppercase">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{BRAND.name}</span>
              </div>

              <h1 className="mt-3 font-heading text-[1.85rem] leading-[1.12] font-extrabold tracking-tight text-cream sm:text-[2.4rem] lg:text-[2.65rem]">
                3-Hour Live <span className="text-gold">Kurti Pattern Making</span> Masterclass
              </h1>

              <p className="mt-2 font-heading text-[15.5px] leading-snug font-semibold text-white sm:text-lg">
                {KURTI_MASTERCLASS_META.subtitle}
              </p>

              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-[13px] text-cream/90 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {KURTI_MASTERCLASS_META.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Video className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {KURTI_MASTERCLASS_META.delivery} • {KURTI_MASTERCLASS_META.language}
                </span>
              </p>

              <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-cream/90">
                {KURTI_MASTERCLASS_META.overview}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-noto text-2xl font-extrabold text-gold sm:text-3xl">
                  {livePriceDisplay}
                </span>
                <span className="font-noto text-sm text-cream/65 line-through">
                  {KURTI_MASTERCLASS_META.strikethroughValue}
                </span>
                <span className="rounded-full border border-gold/45 bg-gold/15 px-3 py-0.5 font-heading text-[11px] font-bold text-gold">
                  Includes 4 Free Bonuses worth {KURTI_MASTERCLASS_META.bonusTotalValue}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#register"
                  onClick={scrollToRegister}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 font-heading text-sm font-bold text-burgundy shadow-md transition-all hover:-translate-y-0.5 hover:bg-cream"
                >
                  {takingPayment ? 'Reserve Your Seat' : 'Show Your Interest'}
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-gold/45 bg-white/10 p-2 shadow-2xl">
                <img
                  src={KURTI_MASTERCLASS_META.heroImage}
                  alt={KURTI_MASTERCLASS_META.heroImageAlt}
                  className="aspect-[4/4.3] w-full rounded-2xl object-cover object-top"
                />
                <div className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-1">
                  <div>
                    <p className="font-heading text-xs font-bold text-gold">{BRAND.mentorName}</p>
                    <p className="font-body text-[11px] text-cream/85">{BRAND.experience}</p>
                  </div>
                  <span className="rounded-full border border-gold/40 bg-burgundy/80 px-3 py-1 font-heading text-[10px] font-bold text-gold uppercase">
                    Live Mentor
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What You Will Learn (3-Hour Schedule) */}
      <section className="heritage-cream-bg relative py-14 text-ink sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              3-Hour Live Schedule
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-burgundy sm:text-3xl">
              From Body Measurements to Custom-Fit Kurti Draft
            </h2>
            <div className="mt-3">
              <HeritageRule />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {KURTI_MASTERCLASS_STAGES.map((stage) => {
              const active = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-heading text-xs font-bold transition-colors ${
                    active
                      ? 'border-burgundy bg-burgundy text-cream shadow-sm'
                      : 'border-gold/55 bg-white text-burgundy hover:border-burgundy'
                  }`}
                >
                  {stage.step}: {stage.title}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid items-center gap-8 rounded-3xl border border-gold/55 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src={activeStage.image}
                alt={activeStage.alt}
                className="aspect-[4/3] w-full rounded-2xl border border-gold/40 object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-cream-muted px-3 py-1 font-heading text-[11px] font-bold text-burgundy uppercase">
                {activeStage.step}
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-burgundy sm:text-2xl">
                {activeStage.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
                {activeStage.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {activeStage.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 font-body text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-burgundy text-[11px] text-gold">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <MeasuringTapeDivider />

      {/* 3. Outcomes + 4 Free Bonuses */}
      <section className="bg-white py-14 text-ink sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-gold/55 bg-cream p-6 sm:p-8 lg:col-span-5">
              <p className="font-heading text-xs font-bold tracking-[0.1em] text-burgundy uppercase">
                Key Outcomes
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-burgundy">
                What You Will Gain in 3 Hours
              </h3>
              <ul className="mt-5 space-y-3">
                {KURTI_MASTERCLASS_OUTCOMES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-burgundy text-gold">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-gold/55 bg-cream p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-heading text-xs font-bold tracking-[0.1em] text-burgundy uppercase">
                  <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
                  Included Free After Attending
                </p>
                <span className="rounded-full bg-burgundy px-3 py-1 font-heading text-[11px] font-bold text-gold">
                  Worth {KURTI_MASTERCLASS_META.bonusTotalValue}
                </span>
              </div>
              <h3 className="mt-2 font-heading text-xl font-bold text-burgundy">
                4 Special Printable Reference Bonuses
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {MASTERCLASS_BONUSES.map((bonus) => (
                  <div key={bonus.title} className="rounded-2xl border border-gold/45 bg-white p-4">
                    <p className="font-heading text-sm font-bold text-burgundy">{bonus.title}</p>
                    <p className="mt-1 font-body text-xs text-ink-muted">
                      {bonus.whenItHelps} • Worth {bonus.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Registration Form */}
      <section
        id="register"
        className="heritage-hero-bg relative scroll-mt-24 py-14 text-cream sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-gold/55 bg-cream p-6 text-ink shadow-2xl sm:p-9">
            <PaisleyCorner className="pointer-events-none absolute top-3 right-3 h-10 w-10 text-gold/30" />
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-heading text-xs font-bold tracking-[0.1em] text-burgundy uppercase">
                  {takingPayment ? 'Reserve Your Seat' : 'Register Your Interest'}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-burgundy">
                  {KURTI_MASTERCLASS_META.title}
                </h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
                  {takingPayment
                    ? 'This masterclass is taught live. Enter your details below to reserve your seat and pay securely, and we will send you the joining link and your WhatsApp community invite.'
                    : 'This masterclass is taught live. Share your details below and we will send you the dates, the booking link and your WhatsApp community invite as soon as the next session is scheduled. No payment is taken here.'}
                </p>
                <div className="mt-5 rounded-2xl border border-gold/45 bg-white p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-heading text-xs font-bold text-ink-muted uppercase">
                      {takingPayment ? 'Masterclass Fee' : 'Usual Masterclass Fee'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-noto text-2xl font-extrabold text-burgundy">
                        {livePriceDisplay}
                      </span>
                      <span className="font-noto text-xs text-ink-muted line-through">
                        {KURTI_MASTERCLASS_META.strikethroughValue}
                      </span>
                    </div>
                  </div>
                </div>
                {/* Flanking rules, same treatment as LotusMedallionDivider, so the
                    motif reads as a divider between the fee and the form rather
                    than as decoration that happens to sit there. */}
                <div className="mt-6 flex items-center gap-4 text-gold/75" aria-hidden="true">
                  <div className="h-px flex-1 bg-current opacity-35" />
                  <PeacockFlourishMotif className="h-12 w-auto shrink-0" />
                  <div className="h-px flex-1 bg-current opacity-35" />
                </div>
              </div>

              <div className="lg:col-span-7">
                {takingPayment ? (
                  <ProgramRegistrationForm
                    program="3-hour-kurti-masterclass"
                    programTitle={KURTI_MASTERCLASS_META.title}
                    amountInr={KURTI_MASTERCLASS_META.amountInr}
                    priceDisplay={KURTI_MASTERCLASS_META.priceDisplay}
                    idPrefix="kurti-mc"
                    onNavigate={onNavigate}
                    nameInputRef={nameInputRef}
                  />
                ) : (
                  <ProgramInterestForm
                    program="3-hour-kurti-masterclass"
                    programTitle={KURTI_MASTERCLASS_META.title}
                    idPrefix="kurti-mc"
                    source={MASTERCLASS_ROUTE}
                    onNavigate={onNavigate}
                    nameInputRef={nameInputRef}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials & FAQs */}
      <section className="heritage-cream-bg py-14 text-ink sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold">
            <LotusMedallionDivider />
          </div>
          <h2 className="mt-4 text-center font-heading text-2xl font-bold text-burgundy sm:text-3xl">
            Learner Feedback &amp; FAQs
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <figure key={t.id} className="rounded-2xl border border-gold/45 bg-white p-5">
                <p className="font-noto text-xs text-gold">{'★'.repeat(t.rating)}</p>
                <blockquote className="mt-2 font-body text-sm leading-relaxed text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-3 font-heading text-xs font-bold text-burgundy">
                  {t.name} • <span className="font-normal text-ink-muted">{t.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {KURTI_MASTERCLASS_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-gold/50 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left font-heading text-sm font-bold text-burgundy"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-gold/30 px-5 py-3.5 font-body text-sm leading-relaxed text-ink-muted">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
