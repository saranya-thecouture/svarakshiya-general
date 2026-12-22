import { ArrowRight } from 'lucide-react';
import { CHALLENGE_ROUTE } from '../config/platform';
import { useReveal } from '../hooks/useReveal';
import { HeritageRule } from './AtelierSvgArt';

interface ProgramComparisonSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

interface ComparisonCardData {
  id: string;
  label: string;
  title: string;
  rows: Array<{ label: string; value: string }>;
  ctaLabel: string;
  primary: boolean;
  href: string;
  targetPath: string;
  targetSection?: string;
}

const PROGRAM_COMPARISONS: ComparisonCardData[] = [
  {
    id: 'masterclass',
    label: 'Live Workshop',
    title: '3-Hour Kurti Pattern Making Masterclass',
    rows: [
      {
        label: 'Learner goal',
        value: 'Understand body measurements, kurti drafting formulas and fit basics.',
      },
      { label: 'Time commitment', value: 'One 3-hour live session.' },
      { label: 'Format', value: 'Interactive live Zoom workshop with live Q&A.' },
      {
        label: 'Practical outcome',
        value: 'Clarity to draft a custom-fit kurti pattern on paper, plus 5 attendance guides.',
      },
    ],
    ctaLabel: 'Preview the 3-Hour Masterclass',
    primary: false,
    href: '/#masterclass',
    targetPath: '/',
    targetSection: 'masterclass',
  },
  {
    id: 'challenge',
    label: 'Guided Program',
    title: '21 Day Kurti Mastery Challenge',
    rows: [
      {
        label: 'Learner goal',
        value: 'Draft, cut, stitch and finish a complete kurti to your own measurements.',
      },
      { label: 'Time commitment', value: 'Three weeks of guided daily practice.' },
      {
        label: 'Format',
        value: '18 recorded lessons, 3 Live Q&As on Zoom, and 45-day community access.',
      },
      {
        label: 'Practical outcome',
        value: 'A stitched and finished kurti, plus 10 included bonus resources.',
      },
    ],
    ctaLabel: 'Explore the 21-Day Challenge',
    primary: true,
    href: CHALLENGE_ROUTE,
    targetPath: CHALLENGE_ROUTE,
  },
];

export function ProgramComparisonSection({ onNavigate }: ProgramComparisonSectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="compare"
      className="heritage-cream-bg scroll-mt-24 text-ink"
      aria-labelledby="compare-heading"
    >
      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-6 sm:pt-18 sm:pb-12 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-burgundy uppercase">
            Choose Your Path
          </p>
          <h2
            id="compare-heading"
            className="mt-2 font-heading text-2xl font-bold tracking-tight text-burgundy sm:text-3xl"
          >
            Which kurti program fits your goal?
          </h2>
          <div className="mt-3.5 flex justify-center">
            <HeritageRule />
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PROGRAM_COMPARISONS.map((program) => (
            <article
              key={program.id}
              className={`flex h-full flex-col rounded-3xl p-6 shadow-xs sm:p-7 ${
                program.primary ? 'border-2 border-gold bg-white' : 'border border-gold/55 bg-white'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex rounded-full px-3 py-1 font-heading text-[10.5px] font-bold tracking-[0.08em] uppercase ${
                    program.primary
                      ? 'bg-burgundy text-cream'
                      : 'border border-gold/60 bg-cream-muted text-burgundy'
                  }`}
                >
                  {program.label}
                </span>
              </div>

              <h3 className="mt-3.5 font-heading text-xl font-bold text-burgundy">
                {program.title}
              </h3>

              <dl className="mt-4 divide-y divide-gold/30 border-t border-gold/30">
                {program.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-3"
                  >
                    <dt className="font-heading text-[11px] font-bold tracking-[0.06em] text-burgundy uppercase sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="font-body text-[13.5px] leading-snug text-ink sm:col-span-8">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto pt-5">
                {program.primary ? (
                  <a
                    href={program.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(program.targetPath, program.targetSection);
                    }}
                    className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-heading text-sm font-bold text-cream shadow-xs transition-all hover:-translate-y-0.5 hover:bg-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                  >
                    {program.ctaLabel}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <a
                    href={program.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(program.targetPath, program.targetSection);
                    }}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-burgundy bg-transparent px-6 py-3 font-heading text-sm font-semibold text-burgundy transition-colors hover:bg-cream-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                  >
                    {program.ctaLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-3xl text-center font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
          The <strong className="font-semibold text-burgundy">Svarakshiya Learning Platform</strong>{' '}
          is the student portal where the 21-Day Challenge is delivered — not a separate third
          program. The 3-Hour Masterclass is optional and not a prerequisite.
        </p>
      </div>
    </section>
  );
}
