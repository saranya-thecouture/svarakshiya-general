import { ArrowRight } from 'lucide-react';
import { CHALLENGE_ROUTE, MASTERCLASS_URL, platformRoutes } from '../config/platform';
import { HeritageRule, MeasuringTapeDivider } from './AtelierSvgArt';

interface FinalDecisionSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function FinalDecisionSection({ onNavigate }: FinalDecisionSectionProps) {
  return (
    <section className="heritage-cream-bg text-ink" aria-labelledby="final-decision-heading">
      <div className="mx-auto max-w-6xl px-5 pt-2 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="rounded-3xl border border-gold/65 bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-12">
          <h2
            id="final-decision-heading"
            className="font-heading text-2xl font-bold text-burgundy sm:text-3xl"
          >
            What would you like to make next?
          </h2>
          <div className="mt-3.5 flex justify-center">
            <HeritageRule />
          </div>
          <p className="mx-auto mt-3.5 max-w-xl font-body text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            Begin with the 3-hour live workshop for drafting clarity, or follow three weeks of
            guided practice to stitch a complete kurti.
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={CHALLENGE_ROUTE}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(CHALLENGE_ROUTE);
              }}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-burgundy px-7 py-3 font-heading text-sm font-bold text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:bg-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
            >
              Explore the 21-Day Challenge
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={MASTERCLASS_URL}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-burgundy px-6 py-3 font-heading text-sm font-semibold text-burgundy transition-colors hover:bg-cream-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
            >
              View upcoming Masterclass sessions
            </a>
          </div>

          {platformRoutes.login && (
            <p className="mt-5 font-body text-xs text-ink-muted">
              <a
                href={platformRoutes.login}
                className="inline-flex min-h-[40px] items-center font-semibold text-burgundy underline decoration-gold/75 underline-offset-4 transition-colors hover:text-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
              >
                Already learning here? Log in
              </a>
            </p>
          )}
        </div>
      </div>

      {/* Measuring-tape seam transitioning into Royal Burgundy Footer */}
      <div className="border-t border-gold/40 bg-burgundy-hover pt-1">
        <MeasuringTapeDivider opacity="high" />
      </div>
    </section>
  );
}
