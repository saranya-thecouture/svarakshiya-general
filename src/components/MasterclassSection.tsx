import { useState } from 'react';
import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { MASTERCLASS_URL } from '../config/platform';
import { MASTERCLASS_BONUSES } from '../data/challenge';
import { TESTIMONIALS } from '../data/testimonials';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';
import { LotusMedallionDivider } from './HeritageMotifs';

interface CurriculumStage {
  id: 'measurements' | 'drafting' | 'custom-fit';
  tabLabel: string;
  badge: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  imageClass: string;
  caption: string;
  bullet: string;
}

const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: 'measurements',
    tabLabel: '01 Measurements',
    badge: 'Stage 1 • Foundation',
    image: '/images/learn-measurements.jpg',
    width: 1024,
    height: 895,
    alt: 'Taking accurate body measurements on a dress form — Masterclass stage preview',
    imageClass: 'object-center',
    caption: 'Accurate body measurement fundamentals',
    bullet: 'Learn exact landmark placement so every draft reflects real body dimensions.',
  },
  {
    id: 'drafting',
    tabLabel: '02 Kurti Drafting',
    badge: 'Stage 2 • Blueprint',
    image: '/images/learn-drafting.jpg',
    width: 1024,
    height: 956,
    alt: 'Mentor drafting a kurti paper pattern on grid paper — Masterclass stage preview',
    imageClass: 'object-center',
    caption: 'Step-by-step back, front & sleeve drafting',
    bullet: 'Follow the live workshop roadmap from back pattern and front bodice to sleeve draft.',
  },
  {
    id: 'custom-fit',
    tabLabel: '03 Custom Fit',
    badge: 'Stage 3 • Fit Clarity',
    image: '/images/learn-custom-fit.jpg',
    width: 1024,
    height: 985,
    alt: 'Finished blue embroidered kurti illustrating custom-fit garment proportions',
    imageClass: 'object-top',
    caption: 'Custom-fit drafting & live Q&A clarity',
    bullet:
      'Ask about shoulder, neckline, and armhole doubts during the dedicated live Q&A blocks.',
  },
];

export function MasterclassSection() {
  const [activeStageId, setActiveStageId] = useState<CurriculumStage['id']>('drafting');
  const { ref: headRef, isVisible: headVisible } = useReveal<HTMLDivElement>();
  const { ref: bodyRef, isVisible: bodyVisible } = useReveal<HTMLDivElement>();

  const activeStage =
    CURRICULUM_STAGES.find((stage) => stage.id === activeStageId) ?? CURRICULUM_STAGES[1];
  const mohanaReview = TESTIMONIALS.find((t) => t.id === 'mohana-devi');

  return (
    <section
      id="masterclass"
      className="heritage-cream-bg relative scroll-mt-24 text-ink"
      aria-labelledby="masterclass-heading"
    >
      <div className="pt-2 pb-2 text-gold">
        <LotusMedallionDivider />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          ref={headRef}
          className={`reveal-up mx-auto max-w-2xl text-center ${headVisible ? 'is-visible' : ''}`}
        >
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
            Evergreen Live Introductory Workshop
          </p>
          <h2
            id="masterclass-heading"
            className="mt-2 font-heading text-3xl font-bold tracking-tight text-burgundy sm:text-[2.15rem]"
          >
            3-Hour Kurti Pattern Making Masterclass
          </h2>
          <div className="mt-3.5 flex justify-center">
            <HeritageRule />
          </div>
          <p className="mt-3.5 font-body text-sm leading-relaxed text-ink sm:text-[15px]">
            In one live Zoom session, beginners walk through body measurements, back and front kurti
            drafting, sleeve proportions, and two live Q&amp;A segments.
          </p>
        </div>

        <div
          ref={bodyRef}
          className={`reveal-up mt-9 overflow-hidden rounded-3xl border border-gold/65 bg-white shadow-sm ${
            bodyVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid lg:grid-cols-12">
            {/* Left: Interactive 3-Stage Preview Photo + Tabs */}
            <div className="flex flex-col border-b border-gold/35 lg:col-span-6 lg:border-r lg:border-b-0">
              <div className="relative flex-1 overflow-hidden bg-cream">
                <img
                  key={activeStage.id}
                  src={activeStage.image}
                  alt={activeStage.alt}
                  width={activeStage.width}
                  height={activeStage.height}
                  loading="lazy"
                  decoding="async"
                  className={`stage-fade h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[340px] ${activeStage.imageClass}`}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-burgundy/75 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-burgundy px-3 py-1 font-heading text-[10.5px] font-bold tracking-[0.06em] text-cream uppercase shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  Live Zoom Workshop
                </div>
                <span className="absolute bottom-3.5 left-3.5 rounded-full border border-gold/60 bg-burgundy/90 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.08em] text-gold uppercase">
                  {activeStage.badge}
                </span>
              </div>

              <div
                className="grid grid-cols-3 gap-1.5 bg-cream-muted p-2"
                role="tablist"
                aria-label="Masterclass preview stages"
              >
                {CURRICULUM_STAGES.map((stage) => {
                  const selected = stage.id === activeStageId;
                  return (
                    <button
                      key={stage.id}
                      id={`mc-tab-${stage.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`mc-panel-${stage.id}`}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`min-h-[44px] cursor-pointer rounded-xl px-1.5 py-2 text-center font-heading text-[10.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:px-2 sm:text-[11px] ${
                        selected
                          ? 'bg-burgundy text-cream shadow-xs'
                          : 'text-ink-muted hover:bg-white hover:text-burgundy'
                      }`}
                    >
                      {stage.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Concise Overview + 5 Attendance Guides + Mohana Devi Feedback */}
            <div className="flex flex-col p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2 text-burgundy">
                <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-heading text-xs font-bold tracking-[0.06em] uppercase">
                  3-Hour Live Session • Zoom
                </span>
              </div>

              <div
                id={`mc-panel-${activeStage.id}`}
                role="tabpanel"
                aria-labelledby={`mc-tab-${activeStage.id}`}
                key={`mc-detail-${activeStage.id}`}
                className="stage-fade mt-3.5 rounded-2xl border border-gold/45 bg-cream p-4"
              >
                <h3 className="font-heading text-base font-bold text-burgundy">
                  {activeStage.caption}
                </h3>
                <p className="mt-1 font-body text-[13px] leading-relaxed text-ink">
                  {activeStage.bullet}
                </p>
              </div>

              {/* Concise 5 Attendance Bonus Guides */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold tracking-[0.08em] text-burgundy uppercase">
                    5 Attendance Guides Included
                  </p>
                  <span className="rounded-full bg-cream-muted px-2.5 py-0.5 font-noto text-[10.5px] font-bold text-burgundy">
                    Worth ₹6,995/- • Free
                  </span>
                </div>
                <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-1">
                  {MASTERCLASS_BONUSES.map((bonus) => (
                    <li
                      key={bonus.number}
                      className="flex items-start gap-2 font-body text-xs leading-snug text-ink"
                    >
                      <span
                        className="font-noto mt-0.5 shrink-0 font-bold text-gold"
                        aria-hidden="true"
                      >
                        ✔
                      </span>
                      <span>{bonus.title}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 font-body text-[11px] text-ink-muted">
                  Delivered after attending the live masterclass. Upcoming session slots are listed
                  on the registration page.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={MASTERCLASS_URL}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-heading text-sm font-bold text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:bg-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                >
                  View upcoming Masterclass sessions
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Mohana Devi's armhole feedback beside the Masterclass preview (not repeated below) */}
              {mohanaReview && (
                <figure className="mt-6 rounded-2xl border border-gold/45 bg-cream/75 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-[10px] font-bold tracking-[0.08em] text-burgundy uppercase">
                      {mohanaReview.sourceProgram}
                    </span>
                    <span
                      className="font-noto text-xs tracking-[0.08em] text-gold"
                      aria-label={`${mohanaReview.rating} out of 5 stars`}
                    >
                      {'★'.repeat(mohanaReview.rating)}
                    </span>
                  </div>
                  <blockquote className="mt-2 font-body text-[13px] leading-relaxed font-medium text-ink">
                    “{mohanaReview.quote}”
                  </blockquote>
                  <figcaption className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-heading font-bold text-burgundy">
                      {mohanaReview.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3 w-3 text-gold" aria-hidden="true" />
                      {mohanaReview.location}
                    </span>
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
