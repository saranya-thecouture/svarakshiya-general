import { Instagram, Mail, Youtube } from 'lucide-react';
import { BRAND, MASTERCLASS_URL } from '../config/platform';

interface FooterProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const complianceLinks: Array<{ label: string; path: string }> = [
    { label: 'About Us', path: '/about-us' },
    { label: 'Contact Us', path: '/contact-us' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Cancellation / Refund Policy', path: '/cancellation-refund-policy' },
  ];

  return (
    <footer className="border-t border-gold/30 bg-burgundy-deep text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              <img
                src="/favicon-32x32.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg border border-gold/40 bg-white object-contain p-0.5"
              />
              <div>
                <div className="font-heading text-base font-bold text-white">{BRAND.shortName}</div>
                <div className="text-[9px] font-semibold tracking-[0.12em] text-gold uppercase">
                  {BRAND.subtitle}
                </div>
              </div>
            </button>

            <p className="mt-4 max-w-sm font-body text-xs leading-relaxed text-blush-bg/90">
              {BRAND.mission}
            </p>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={`mailto:${BRAND.supportEmail}`}
                className="inline-flex w-fit items-center gap-2 font-body text-xs font-medium text-gold transition-opacity hover:opacity-85"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {BRAND.supportEmail}
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-plum text-white transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-plum text-white transition-colors hover:border-gold hover:text-gold"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="ml-2 font-body text-xs font-semibold text-blush-bg/90">
                {BRAND.community}
              </span>
            </div>
          </div>

          {/* Academy Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-[0.1em] text-gold uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 font-body text-xs text-blush-bg/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'about')}
                  className="cursor-pointer transition-colors hover:text-gold"
                >
                  Meet Your Mentor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'programs')}
                  className="cursor-pointer transition-colors hover:text-gold"
                >
                  Masterclass &amp; Platform
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'testimonials')}
                  className="cursor-pointer transition-colors hover:text-gold"
                >
                  Student Testimonials
                </button>
              </li>
              <li>
                <a href={MASTERCLASS_URL} className="transition-colors hover:text-gold">
                  3-Hour Masterclass
                </a>
              </li>
            </ul>
          </div>

          {/* Razorpay Compliance & Policies */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-bold tracking-[0.1em] text-gold uppercase">
              Policies &amp; Support
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 font-body text-xs text-blush-bg/90 sm:grid-cols-2 md:grid-cols-1">
              {complianceLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 font-body text-[11px] text-blush-bg/80 sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-semibold text-gold">{BRAND.mentorHandle}</p>
        </div>
      </div>
    </footer>
  );
}
