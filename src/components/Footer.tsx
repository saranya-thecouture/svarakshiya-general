import { Instagram, Mail, Youtube } from 'lucide-react';
import {
  BLOUSE_MASTERCLASS_ROUTE,
  BRAND,
  CHALLENGE_ROUTE,
  MASTERCLASS_URL,
  platformRoutes,
} from '../config/platform';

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
    <footer className="bg-burgundy text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="group flex cursor-pointer flex-col items-start text-left"
              aria-label={`${BRAND.name} home`}
            >
              <div className="h-[104px] w-[158px] overflow-hidden rounded-xl border border-gold/35 bg-burgundy shadow-xs transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src="/images/full_logo.webp"
                  alt={BRAND.shortName}
                  width={480}
                  height={316}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-2 pl-0.5 font-heading text-[15px] font-semibold tracking-[0.08em] text-gold uppercase">
                {BRAND.subtitle}
              </div>
            </button>

            <p className="mt-4 max-w-sm font-body text-xs leading-relaxed text-cream/85">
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
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-burgundy-hover text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-burgundy-hover text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="ml-2 font-body text-xs font-semibold text-cream/90">
                {BRAND.community}
              </span>
            </div>
          </div>

          {/* Academy Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-[0.1em] text-gold uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 font-body text-xs text-cream/85">
              <li>
                <a
                  href={CHALLENGE_ROUTE}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(CHALLENGE_ROUTE);
                  }}
                  className="font-semibold text-gold transition-opacity hover:opacity-85"
                >
                  21 Day Kurti Mastery Challenge
                </a>
              </li>
              <li>
                <a
                  href={BLOUSE_MASTERCLASS_ROUTE}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(BLOUSE_MASTERCLASS_ROUTE);
                  }}
                  className="font-semibold text-gold transition-opacity hover:opacity-85"
                >
                  2-Day Live Blouse Masterclass
                </a>
              </li>
              <li>
                <a
                  href="/#platform"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/', 'platform');
                  }}
                  className="transition-colors hover:text-gold"
                >
                  Svarakshiya Learning Platform
                </a>
              </li>
              <li>
                <a
                  href="/#masterclass"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/', 'masterclass');
                  }}
                  className="transition-colors hover:text-gold"
                >
                  3-Hour Masterclass
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/', 'about');
                  }}
                  className="transition-colors hover:text-gold"
                >
                  Meet Saranya
                </a>
              </li>
              <li>
                <a
                  href="/#testimonials"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/', 'testimonials');
                  }}
                  className="transition-colors hover:text-gold"
                >
                  Learner Feedback
                </a>
              </li>
              {platformRoutes.login && (
                <li>
                  <a href={platformRoutes.login} className="transition-colors hover:text-gold">
                    Student login
                  </a>
                </li>
              )}
              <li>
                <a href={MASTERCLASS_URL} className="transition-colors hover:text-gold">
                  View upcoming Masterclass sessions
                </a>
              </li>
            </ul>
          </div>

          {/* Razorpay Compliance & Policies */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-bold tracking-[0.1em] text-gold uppercase">
              Policies &amp; Support
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 font-body text-xs text-cream/85 sm:grid-cols-2 md:grid-cols-1">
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gold/25 pt-6 font-body text-[11px] text-cream/80 sm:flex-row">
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-semibold text-gold">{BRAND.mentorHandle}</p>
        </div>
      </div>
    </footer>
  );
}
