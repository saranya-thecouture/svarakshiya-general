import { ArrowRight, BookOpen, Clock, GraduationCap, MessageSquare, Sparkles } from 'lucide-react';
import { MASTERCLASS_URL, platformRoutes } from '../config/platform';

interface SpotlightSectionProps {
  onOpenPortalModal: (intent: 'courses') => void;
}

const MASTERCLASS_HIGHLIGHTS = [
  'Accurate body measurement fundamentals for real proportions',
  'Step-by-step kurti pattern drafting formulas & proportions',
  'Custom-fit drafting confidence with live Q&A clarity',
];

const PLATFORM_FEATURES = [
  {
    icon: GraduationCap,
    title: '21-Day Kurti Mastery Challenge',
    desc: 'Guided cohort program taking you from fundamentals to finished garments.',
  },
  {
    icon: BookOpen,
    title: 'Recorded Courses & Charts',
    desc: 'Structured on-demand video lessons, handbooks, and reference downloads.',
  },
  {
    icon: MessageSquare,
    title: 'Student Community & Support',
    desc: 'Ask doubts, share your garment progress, and grow with fellow learners.',
  },
];

export function SpotlightSection({ onOpenPortalModal }: SpotlightSectionProps) {
  const isPlatformLive = Boolean(platformRoutes.courses);

  return (
    <section
      id="programs"
      className="scroll-mt-16 bg-cream py-16 sm:py-22"
      aria-labelledby="programs-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-berry uppercase">
            Learn With Svarakshiya
          </p>
          <h2
            id="programs-heading"
            className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-[2.15rem]"
          >
            Flagship Masterclass &amp; <span className="text-burgundy">Learning Platform</span>
          </h2>
          <div className="mt-4 flex justify-center">
            <span className="split-bar-light" aria-hidden="true" />
          </div>
          <p className="mt-4 font-body text-sm leading-relaxed text-slate-muted sm:text-[15px]">
            Start with our signature live pattern-making workshop, then continue your journey inside
            our dedicated student portal.
          </p>
        </div>

        {/* Two side-by-side Spotlight Cards */}
        <div className="mt-12 grid gap-7 lg:grid-cols-2 lg:items-stretch">
          {/* Left Card (Primary): Evergreen 3-Hour Kurti Pattern Making Masterclass */}
          <article className="flex flex-col overflow-hidden rounded-3xl border-[1.5px] border-blush-border bg-white shadow-md transition-shadow hover:shadow-lg">
            <div className="relative">
              <img
                src="/images/learn-drafting.jpg"
                alt="Professional kurti pattern drafting demonstration"
                className="h-56 w-full object-cover object-center"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-crimson px-3.5 py-1.5 font-heading text-[11px] font-bold tracking-[0.06em] text-white uppercase shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Live Online Workshop
              </div>
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <div className="flex items-center gap-2 text-berry">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-heading text-xs font-bold tracking-[0.06em] uppercase">
                  3-Hour Interactive Session • Zoom
                </span>
              </div>

              <h3 className="mt-3 font-heading text-2xl leading-snug font-bold text-burgundy">
                3-Hour Kurti Pattern Making Masterclass
              </h3>

              <p className="mt-3 font-body text-sm leading-relaxed text-body">
                Build a strong foundation in kurti drafting through a clear, beginner-friendly live
                workshop. Learn practical techniques you can apply immediately to custom-fit
                garments—with upcoming batch dates announced on the registration page.
              </p>

              <ul className="mt-5 space-y-2.5">
                {MASTERCLASS_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="font-noto mt-0.5 shrink-0 text-sm leading-none font-bold text-amber"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                    <span className="font-body text-[13.5px] leading-snug text-body">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <div className="mb-4 grid grid-cols-2 gap-3">
                  <figure className="overflow-hidden rounded-xl border border-stone-border bg-cream">
                    <img
                      src="/images/learn-measurements.jpg"
                      alt="Taking accurate body measurements"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="px-2.5 py-1.5 text-center font-heading text-[10px] font-bold tracking-[0.06em] text-stone-muted uppercase">
                      Accurate Measurements
                    </figcaption>
                  </figure>
                  <figure className="overflow-hidden rounded-xl border border-stone-border bg-cream">
                    <img
                      src="/images/learn-custom-fit.jpg"
                      alt="Custom-fit garment construction"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    <figcaption className="px-2.5 py-1.5 text-center font-heading text-[10px] font-bold tracking-[0.06em] text-stone-muted uppercase">
                      Custom-Fit Finishing
                    </figcaption>
                  </figure>
                </div>

                <a
                  href={MASTERCLASS_URL}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 font-heading text-sm font-bold text-white shadow-sm transition-colors hover:bg-burgundy-hover"
                >
                  Explore the Masterclass
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Right Card (Secondary): Svarakshiya Learning Platform (Burgundy + Gold Focal Card) */}
          <article className="flex flex-col overflow-hidden rounded-3xl border-2 border-gold bg-burgundy text-white shadow-md">
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-plum px-3.5 py-1.5 font-heading text-[11px] font-bold tracking-[0.08em] text-blush-bg uppercase">
                  Student Portal
                </span>
                <span className="inline-flex items-center rounded-full bg-gold px-3.5 py-1.5 font-heading text-[11px] font-extrabold tracking-[0.06em] text-burgundy uppercase">
                  {isPlatformLive ? 'Portal Live' : 'Launching Soon'}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl leading-snug font-bold text-white">
                Svarakshiya Learning Platform
              </h3>

              <p className="mt-3 font-body text-sm leading-relaxed text-blush-bg">
                Our dedicated learning hub brings together structured self-paced courses, guided
                challenges, and an encouraging student community—designed so you can learn,
                practice, and grow at your own pace.
              </p>

              <div className="mt-6 space-y-3.5">
                {PLATFORM_FEATURES.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3.5 rounded-2xl border border-gold/30 bg-plum p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-bold text-white">{title}</h4>
                      <p className="mt-1 font-body text-xs leading-relaxed text-blush-bg/90">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-7">
                {isPlatformLive && platformRoutes.courses ? (
                  <a
                    href={platformRoutes.courses}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-extrabold text-burgundy shadow-sm transition-opacity hover:opacity-95"
                  >
                    Access Learning Platform
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenPortalModal('courses')}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-extrabold text-burgundy shadow-sm transition-opacity hover:opacity-95"
                  >
                    Launching Soon — Learn More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <p className="mt-3 text-center font-body text-xs text-blush-bg/85">
                  {isPlatformLive
                    ? 'Sign in with your enrolled student account to view courses.'
                    : 'Portal access link will be activated here upon public launch.'}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
