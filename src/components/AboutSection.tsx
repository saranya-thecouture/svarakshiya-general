import { Instagram, Youtube } from 'lucide-react';
import { BRAND } from '../config/platform';

const ACADEMY_PILLARS = [
  'Simplify technical pattern-drafting formulas into clear, repeatable steps.',
  'Draft accurate kurti blocks tailored to real individual body measurements.',
  'Eliminate common armhole, neckline, and fitting mistakes with confidence.',
  'Built for homemakers, home tailors, boutique owners, and aspiring designers.',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-forest text-white"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Academy & Mentor Story */}
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-gold uppercase">
              About Our Institute &amp; Mentor
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-heading text-3xl leading-tight font-bold text-white sm:text-[2.15rem]"
            >
              Meet {BRAND.mentorName}
            </h2>

            <div className="mt-4">
              <span className="split-bar-dark" aria-hidden="true" />
            </div>

            <p className="mt-5 font-body text-[15px] leading-relaxed text-white/90">
              {BRAND.mentorName} is a {BRAND.role} with over 10+ years of experience in fashion
              designing, pattern making, and garment construction. Through {BRAND.name}, she helps
              aspiring fashion designers, tailoring professionals, and women entrepreneurs master
              well-fitted garments from the ground up.
            </p>

            <p className="mt-3.5 font-body text-[14px] leading-relaxed text-white/80">
              Her teaching focuses on simplifying technical concepts into practical, easy-to-follow
              methods—making professional fashion education approachable for learners across India
              and worldwide.
            </p>

            <ul className="mt-7 space-y-3">
              {ACADEMY_PILLARS.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3">
                  <span
                    className="font-noto mt-0.5 shrink-0 text-base leading-none font-bold text-gold"
                    aria-hidden="true"
                  >
                    ✔
                  </span>
                  <span className="font-noto text-sm leading-relaxed text-white/95 sm:text-[15px]">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>

            <blockquote className="mt-8 border-l-2 border-gold pl-4 font-body text-[14px] italic leading-relaxed text-mint">
              “{BRAND.mission}”
            </blockquote>
          </div>

          {/* Right: Circular Dashed-Ring Portrait + Mentor Authority Card (Rulebook Section 4.3) */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative z-10 flex items-center justify-center rounded-full border-2 border-dashed border-gold p-3">
              <div className="rounded-full border-4 border-white bg-teal-ring p-1 shadow-xl">
                <img
                  src="/images/saranya-mentor-navy.jpg"
                  alt={`${BRAND.mentorName} — ${BRAND.role}`}
                  className="h-56 w-56 rounded-full object-cover object-top sm:h-64 sm:w-64"
                />
              </div>
            </div>

            <div className="-mt-8 w-full max-w-sm rounded-2xl border border-stone-border bg-mentor-card px-6 pt-12 pb-6 text-center text-charcoal shadow-xl">
              <h3 className="font-heading text-xl font-bold text-burgundy">{BRAND.mentorName}</h3>
              <p className="mt-1 font-body text-xs font-semibold text-berry">
                {BRAND.mentorInstagramHandle}
              </p>
              <p className="mt-2 font-body text-[13px] font-medium text-body">{BRAND.role}</p>
              <p className="mt-1 font-body text-xs font-bold text-charcoal">{BRAND.experience}</p>

              <div className="my-4 h-px w-full bg-stone-border" aria-hidden="true" />

              <div className="flex flex-col items-center gap-3">
                <span className="font-heading text-xs font-bold tracking-[0.06em] text-burgundy uppercase">
                  {BRAND.community}
                </span>

                <div className="flex items-center justify-center gap-3">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Follow Saranya Rambhilash on Instagram"
                    className="inline-flex items-center gap-1.5 rounded-full border border-blush-border bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-burgundy transition-colors hover:bg-blush-bg/60"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    Instagram
                  </a>
                  <a
                    href={BRAND.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Subscribe to Saranya Rambhilash on YouTube"
                    className="inline-flex items-center gap-1.5 rounded-full border border-blush-border bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-burgundy transition-colors hover:bg-blush-bg/60"
                  >
                    <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
