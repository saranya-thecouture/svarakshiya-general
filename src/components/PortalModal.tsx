import { useEffect } from 'react';
import { ArrowRight, Mail, Sparkles, X } from 'lucide-react';
import { BRAND, MASTERCLASS_URL } from '../config/platform';
import { HeritageRule } from './AtelierSvgArt';

export type PortalModalIntent = 'login' | 'signup' | 'courses' | null;

interface PortalModalProps {
  intent: PortalModalIntent;
  onClose: () => void;
}

const INTENT_COPY: Record<
  Exclude<PortalModalIntent, null>,
  { heading: string; message: string }
> = {
  login: {
    heading: 'Student Portal Launching Soon',
    message: `Student login for the ${BRAND.name} Learning Platform is being finalized on our dedicated portal domain. Existing and new learners will receive direct sign-in instructions via email once live.`,
  },
  signup: {
    heading: 'Student Portal Launching Soon',
    message: `New student registrations on the ${BRAND.name} Learning Platform are opening soon. In the meantime, you can begin right away with our live 3-Hour Kurti Pattern Making Masterclass.`,
  },
  courses: {
    heading: 'Student Portal Launching Soon',
    message: `Our self-paced courses, 21-Day Kurti Mastery Challenge, and student community hub are preparing for public launch. You can reach us anytime for batch updates or start with our live Masterclass.`,
  },
};

export function PortalModal({ intent, onClose }: PortalModalProps) {
  useEffect(() => {
    if (!intent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [intent, onClose]);

  if (!intent) return null;

  const copy = INTENT_COPY[intent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-transparent p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={onClose}
    >
      <div
        className="stage-fade relative w-full max-w-md rounded-3xl border-2 border-gold bg-white p-7 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gold/60 text-burgundy transition-colors hover:bg-cream"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 font-heading text-[11px] font-extrabold tracking-[0.06em] text-ink uppercase">
          <Sparkles className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
          Launching Soon
        </div>

        <h2
          id="portal-modal-title"
          className="mt-4 font-heading text-2xl leading-tight font-bold text-burgundy"
        >
          {copy.heading}
        </h2>

        <div className="mt-3">
          <HeritageRule />
        </div>

        <p className="mt-4 font-body text-sm leading-relaxed text-ink">{copy.message}</p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={MASTERCLASS_URL}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-3 font-heading text-sm font-bold text-cream transition-colors hover:bg-burgundy-hover"
          >
            Explore 3-Hour Masterclass
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${BRAND.supportEmail}?subject=Student%20Portal%20Launch%20Update`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/70 bg-cream px-5 py-3 font-heading text-xs font-semibold text-burgundy transition-colors hover:border-burgundy hover:bg-cream-muted"
          >
            <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
            Email {BRAND.supportEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
