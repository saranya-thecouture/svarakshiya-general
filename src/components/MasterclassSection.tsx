import { useState } from 'react';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { MASTERCLASS_URL } from '../config/platform';
import { MASTERCLASS_BONUSES } from '../data/challenge';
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
    alt: 'Taking accurate body measurements on a dress form',
    imageClass: 'object-center',
    caption: 'Accurate body measurement fundamentals for real proportions',
    bullet: 'Learn exact landmark placement so every pattern reflects real body dimensions.',
  },
  {
    id: 'drafting',
    tabLabel: '02 Kurti Drafting',
    badge: 'Stage 2 • Blueprint',
    image: '/images/learn-drafting.jpg',
    width: 1024,
    height: 956,
    alt: 'Professional kurti pattern drafting demonstration on grid paper',
    imageClass: 'object-center',
    caption: 'Step-by-step kurti pattern drafting formulas & proportions',
    bullet: 'Master clear drafting sequences for clean shoulders, necklines, and armholes.',
  },
  {
    id: 'custom-fit',
    tabLabel: '03 Custom Fit',
    badge: 'Stage 3 • Finishing',
    image: '/images/learn-custom-fit.jpg',
    width: 1024,
    height: 985,
    alt: 'Completed custom-fit kurti garment construction',
    imageClass: 'object-top',
    caption: 'Custom-fit drafting confidence with live Q&A clarity',
    bullet: 'Apply individual adjustments and resolve common fitting doubts live with Saranya.',
  },
];

export function MasterclassSection() {
  const [activeStageId, setActiveStageId] = useState<CurriculumStage['id']>('drafting');
  const { ref: headRef, isVisible: headVisible } = useReveal<HTMLDivElement>();
  const { ref: bodyRef, isVisible: bodyVisible } = useReveal<HTMLDivElement>();

  const activeStage =
    CURRICULUM_STAGES.find((stage) => stage.id === activeStageId) ?? CURRICULUM_STAGES[1];

  return (
    <section
      id="masterclass"
      className="heritage-cream-bg relative scroll-mt-16"
      aria-labelledby="masterclass-heading"
    >
      <div className="pt-2 pb-4 text-gold">
        <LotusMedallionDivider />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div
          ref={headRef}
          className={`reveal-up mx-auto max-w-2xl text-center ${headVisible ? 'is-visible' : ''}`}
        >
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
            Live Introductory Workshop
          </p>
          <h2
            id="masterclass-heading"
            className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-burgundy sm:text-[2.15rem]"
          >
            3-Hour Kurti Pattern Making Masterclass
          </h2>
          <div className="mt-4 flex justify-center">
            <HeritageRule />
          </div>
          <p className="mt-4 font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            New to pattern making? Start with our interactive 3-hour live Zoom workshop—designed to
            help you draft accurate, custom-fit kurti patterns with confidence.
          </p>
        </div>

        <div
          ref={bodyRef}
          className={`reveal-up mt-11 overflow-hidden rounded-3xl border-[1.5px] border-gold/65 bg-white shadow-md ${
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
                  className={`stage-fade h-72 w-full object-cover lg:h-full lg:min-h-[360px] ${activeStage.imageClass}`}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-burgundy/75 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-burgundy px-3.5 py-1.5 font-heading text-[11px] font-bold tracking-[0.06em] text-cream uppercase shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  Live Online Workshop
                </div>
                <span className="absolute bottom-4 left-4 rounded-full border border-gold/60 bg-burgundy/90 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.08em] text-gold uppercase backdrop-blur-xs">
                  {activeStage.badge}
                </span>
              </div>

              <div
                className="grid grid-cols-3 gap-1.5 bg-cream-muted p-2"
                role="tablist"
                aria-label="Masterclass curriculum preview stages"
              >
                {CURRICULUM_STAGES.map((stage) => {
                  const selected = stage.id === activeStageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`cursor-pointer rounded-xl px-2 py-2.5 text-center font-heading text-[10.5px] font-bold transition-all duration-200 sm:text-[11px] ${
                        selected
                          ? 'bg-burgundy text-cream shadow-sm'
                          : 'text-ink-muted hover:bg-white hover:text-burgundy'
                      }`}
                    >
                      {stage.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Evergreen Overview + 5 Attendance Bonus Guides */}
            <div className="flex flex-col p-7 sm:p-9 lg:col-span-6">
              <div className="flex items-center gap-2 text-burgundy">
                <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="font-heading text-xs font-bold tracking-[0.06em] uppercase">
                  3-Hour Interactive Session • On Zoom
                </span>
              </div>

              <div
                key={`mc-detail-${activeStage.id}`}
                className="stage-fade mt-4 rounded-2xl border border-gold/50 bg-cream p-4"
              >
                <h3 className="font-heading text-base font-bold text-burgundy">
                  {activeStage.caption}
                </h3>
                <p className="mt-1 font-body text-xs leading-relaxed text-ink sm:text-[13px]">
                  {activeStage.bullet}
                </p>
              </div>

              {/* Attendance Bonus Guides (Evergreen) */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold tracking-[0.08em] text-burgundy uppercase">
                    5 Attendance Bonus Guides
                  </p>
                  <span className="rounded-full bg-gold px-3 py-0.5 font-noto text-[10.5px] font-extrabold text-ink uppercase">
                    Worth ₹6,995/- • Free
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2">
                  {MASTERCLASS_BONUSES.map((bonus) => (
                    <li
                      key={bonus.number}
                      className="flex items-center justify-between gap-3 rounded-xl border border-gold/30 bg-cream/65 px-3 py-2"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-medium text-ink">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-burgundy font-heading text-[10px] font-bold text-gold">
                          {bonus.number}
                        </span>
                        {bonus.title}
                      </span>
                      <span className="font-noto shrink-0 text-[11px] font-semibold text-ink-muted">
                        {bonus.value}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 font-body text-[11px] text-ink-muted italic">
                  Delivered after attending the live masterclass. Batch dates are shared on the
                  registration page.
                </p>
              </div>

              <div className="mt-auto pt-7">
                <a
                  href={MASTERCLASS_URL}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 font-heading text-sm font-bold text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-hover hover:shadow-md"
                >
                  Explore the Masterclass
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
