import { Instagram, Youtube } from 'lucide-react';
import { BRAND } from '../config/platform';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';
import { LotusMedallionDivider } from './HeritageMotifs';

const ACADEMY_PILLARS = [
  'Simplify technical pattern-drafting formulas into clear, repeatable steps.',
  'Draft accurate kurti blocks tailored to real individual body measurements.',
  'Eliminate common armhole, neckline, and fitting mistakes with confidence.',
  'Built for homemakers, home tailors, boutique owners, and aspiring designers.',
];

export function AboutSection() {
  const { ref: leftRef, isVisible: leftVisible } = useReveal<HTMLDivElement>();
  const { ref: rightRef, isVisible: rightVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="heritage-cream-bg scroll-mt-16 text-ink"
      aria-labelledby="about-heading"
    >
      <div className="pt-2 pb-4 text-gold">
        <LotusMedallionDivider />
      </div>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Institute & Mentor Heritage Story */}
          <div
            ref={leftRef}
            className={`reveal-up lg:col-span-7 ${leftVisible ? 'is-visible' : ''}`}
          >
            <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
              About Our Institute &amp; Mentor
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-heading text-3xl leading-tight font-bold text-burgundy sm:text-[2.2rem]"
            >
              Meet {BRAND.mentorName}
            </h2>

            <div className="mt-4">
              <HeritageRule />
            </div>

            <p className="mt-5 font-body text-[15px] leading-relaxed text-ink sm:text-[15.5px]">
              {BRAND.mentorName} is a {BRAND.role} with over 10+ years of experience in fashion
              designing, pattern making, and garment construction. Through {BRAND.name}, she helps
              aspiring fashion designers, tailoring professionals, and women entrepreneurs master
              well-fitted garments from the ground up.
            </p>

            <p className="mt-3.5 font-body text-[14px] leading-relaxed text-ink-muted">
              Her teaching focuses on simplifying technical concepts into practical, easy-to-follow
              methods—making professional fashion education approachable for learners across India
              and worldwide.
            </p>

            <ul className="mt-7 space-y-3">
              {ACADEMY_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-3 rounded-xl border border-gold/40 bg-white px-4 py-3 shadow-xs transition-colors hover:border-gold"
                >
                  <span
                    className="font-noto mt-0.5 shrink-0 text-base leading-none font-bold text-gold"
                    aria-hidden="true"
                  >
                    ✔
                  </span>
                  <span className="font-noto text-sm leading-relaxed text-ink sm:text-[14.5px]">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>

            {/* Stitched heritage mission callout */}
            <blockquote className="mt-8 rounded-2xl border border-dashed border-gold bg-cream-muted/85 px-5 py-4">
              <p className="font-heading text-[10px] font-bold tracking-[0.12em] text-burgundy uppercase">
                Our Mission
              </p>
              <p className="mt-1.5 font-body text-[14.5px] leading-relaxed font-medium italic text-burgundy">
                “{BRAND.mission}”
              </p>
            </blockquote>
          </div>

          {/* Right: Circular Dashed-Gold Portrait + White Heritage Authority Card */}
          <div
            ref={rightRef}
            className={`reveal-scale flex flex-col items-center lg:col-span-5 ${
              rightVisible ? 'is-visible' : ''
            }`}
          >
            <div className="mentor-halo relative z-10 flex items-center justify-center rounded-full border-2 border-dashed border-gold p-3">
              <div className="rounded-full border-4 border-white bg-burgundy p-1 shadow-lg">
                <img
                  src="/images/saranya-mentor-navy.jpg"
                  alt={`${BRAND.mentorName} — ${BRAND.role}`}
                  width={682}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-56 rounded-full object-cover object-top sm:h-64 sm:w-64"
                />
              </div>
            </div>

            <div className="-mt-8 w-full max-w-sm rounded-3xl border-[1.5px] border-gold/70 bg-white px-6 pt-12 pb-6 text-center text-ink shadow-[0_20px_48px_-24px_rgba(77,17,42,0.22)]">
              <h3 className="font-heading text-xl font-bold text-burgundy">{BRAND.mentorName}</h3>
              <p className="mt-1 font-body text-xs font-semibold text-ink-muted">
                {BRAND.mentorInstagramHandle}
              </p>
              <p className="mt-2 font-body text-[13px] font-medium text-ink">{BRAND.role}</p>

              {/* Two-stat atelier heritage strip */}
              <div className="my-5 grid grid-cols-2 divide-x divide-gold/40 rounded-2xl border border-gold/45 bg-cream py-3">
                <div className="px-2">
                  <div className="font-heading text-lg font-extrabold text-burgundy">10+</div>
                  <div className="mt-0.5 font-body text-[10px] font-semibold tracking-[0.06em] text-ink-muted uppercase">
                    Years Experience
                  </div>
                </div>
                <div className="px-2">
                  <div className="font-heading text-lg font-extrabold text-burgundy">140K+</div>
                  <div className="mt-0.5 font-body text-[10px] font-semibold tracking-[0.06em] text-ink-muted uppercase">
                    Community
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Saranya Rambhilash on Instagram"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-cream px-4 py-2 font-heading text-xs font-semibold text-burgundy transition-all hover:-translate-y-px hover:border-burgundy hover:bg-cream-muted"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  Instagram
                </a>
                <a
                  href={BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to Saranya Rambhilash on YouTube"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-cream px-4 py-2 font-heading text-xs font-semibold text-burgundy transition-all hover:-translate-y-px hover:border-burgundy hover:bg-cream-muted"
                >
                  <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
