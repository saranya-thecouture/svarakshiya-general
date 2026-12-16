import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import {
  type ComplianceRoute,
  LEGAL_CONFIG,
  LEGAL_DOCUMENTS,
  PRICING_TIERS,
} from '../config/legal';
import { BRAND, MASTERCLASS_URL } from '../config/platform';

interface LegalPageProps {
  route: ComplianceRoute;
  onNavigate: (path: string, sectionId?: string) => void;
  onOpenPortalModal: (intent: 'courses') => void;
}

function BackToHomeButton({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onNavigate('/')}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-border bg-white px-4 py-2 font-heading text-xs font-semibold text-burgundy shadow-xs transition-colors hover:border-burgundy hover:bg-blush-bg/40"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      Back to Home
    </button>
  );
}

export function LegalPage({ route, onNavigate, onOpenPortalModal }: LegalPageProps) {
  const renderPricing = () => (
    <>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {PRICING_TIERS.map((tier) => (
          <article
            key={tier.name}
            className={`flex flex-col rounded-3xl p-7 shadow-sm sm:p-8 ${
              tier.status === 'available'
                ? 'border-[1.5px] border-blush-border bg-white'
                : 'border-2 border-gold bg-burgundy text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex rounded-full px-3.5 py-1 font-heading text-[11px] font-bold tracking-[0.06em] uppercase ${
                  tier.status === 'available' ? 'bg-crimson text-white' : 'bg-gold text-burgundy'
                }`}
              >
                {tier.badge}
              </span>
              <span
                className={`font-body text-xs font-semibold ${
                  tier.status === 'available' ? 'text-slate-muted' : 'text-blush-bg'
                }`}
              >
                {tier.status === 'available'
                  ? `Currency: ${LEGAL_CONFIG.currency}`
                  : 'Signed-In Members Only'}
              </span>
            </div>

            <h2
              className={`mt-4 font-heading text-2xl font-bold ${
                tier.status === 'available' ? 'text-burgundy' : 'text-white'
              }`}
            >
              {tier.name}
            </h2>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              {tier.anchorDisplay && (
                <span
                  className={`font-noto text-lg font-medium line-through ${
                    tier.status === 'available' ? 'text-stone-muted' : 'text-blush-border'
                  }`}
                >
                  {tier.anchorDisplay}
                </span>
              )}
              <span
                className={`font-extrabold ${
                  tier.status === 'available'
                    ? 'font-noto text-3xl text-burgundy sm:text-4xl'
                    : 'font-heading text-2xl text-gold sm:text-3xl'
                }`}
              >
                {tier.priceDisplay}
              </span>
            </div>

            <p
              className={`mt-2 font-body text-xs leading-relaxed ${
                tier.status === 'available' ? 'text-slate-muted' : 'text-blush-bg/90'
              }`}
            >
              {tier.billingNote}
            </p>

            <p
              className={`mt-4 font-body text-sm leading-relaxed ${
                tier.status === 'available' ? 'text-body' : 'text-blush-bg'
              }`}
            >
              {tier.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {tier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span
                    className={`font-noto mt-0.5 shrink-0 text-sm leading-none font-bold ${
                      tier.status === 'available' ? 'text-amber' : 'text-gold'
                    }`}
                    aria-hidden="true"
                  >
                    ✔
                  </span>
                  <span
                    className={`font-noto text-sm leading-snug ${
                      tier.status === 'available' ? 'text-body' : 'text-white/95'
                    }`}
                  >
                    {feat}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              {tier.ctaHref ? (
                <a
                  href={tier.ctaHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 font-heading text-sm font-bold text-white transition-colors hover:bg-burgundy-hover"
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenPortalModal('courses')}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-extrabold text-burgundy transition-opacity hover:opacity-95"
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-stone-border bg-white p-6 shadow-xs sm:p-7">
        <h3 className="font-heading text-lg font-bold text-charcoal">
          Payment Transparency &amp; Digital Delivery
        </h3>
        <ul className="mt-3 space-y-2 font-body text-sm leading-relaxed text-body">
          <li>
            • All listed prices are displayed in Indian Rupees (
            <span className="font-noto font-semibold">INR / ₹</span>) unless explicitly shown
            otherwise for international checkouts.
          </li>
          <li>
            • Online payments are securely processed via Razorpay (UPI, cards, net banking, and
            supported international cards).
          </li>
          <li>
            • Promotional masterclass fees may vary by batch; confirmed registrations are always
            honored at the checkout amount paid.
          </li>
          <li>
            • All workshops and digital resources are delivered online; no physical goods are
            shipped.
          </li>
        </ul>
      </div>
    </>
  );

  const renderContact = () => (
    <div className="mt-8 grid gap-6 lg:grid-cols-12">
      <div className="rounded-3xl border border-stone-border bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
        <h2 className="font-heading text-xl font-bold text-burgundy">Get in Touch With Us</h2>
        <p className="mt-2 font-body text-sm leading-relaxed text-body">
          Reach out for workshop registration help, payment confirmations, digital access queries,
          or billing/refund assistance. We respond as promptly as possible during business hours.
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-border bg-cream p-4">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.06em] text-berry uppercase">
                Support Email
              </p>
              <a
                href={`mailto:${LEGAL_CONFIG.supportEmail}`}
                className="mt-0.5 inline-block font-body text-sm font-semibold text-charcoal hover:text-burgundy"
              >
                {LEGAL_CONFIG.supportEmail}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-border bg-cream p-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.06em] text-berry uppercase">
                Phone / WhatsApp Support
              </p>
              <p className="mt-0.5 font-body text-sm font-medium text-charcoal">
                {LEGAL_CONFIG.supportPhone}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-border bg-cream p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.06em] text-berry uppercase">
                Support Hours
              </p>
              <p className="mt-0.5 font-body text-sm text-charcoal">{LEGAL_CONFIG.supportHours}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-border bg-cream p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.06em] text-berry uppercase">
                Registered Operating Address
              </p>
              <p className="mt-0.5 font-body text-sm text-charcoal">
                {LEGAL_CONFIG.operatingAddress}
              </p>
            </div>
          </div>
        </div>
      </div>

      <aside className="flex flex-col gap-6 lg:col-span-5">
        <div className="rounded-3xl border border-blush-border bg-white p-7 shadow-sm">
          <div className="flex items-center gap-2 text-burgundy">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-heading text-base font-bold">Business &amp; Grievance Details</h3>
          </div>
          <dl className="mt-4 space-y-3 font-body text-xs leading-relaxed text-body">
            <div>
              <dt className="font-bold text-charcoal">Brand Name</dt>
              <dd>{LEGAL_CONFIG.organizationName}</dd>
            </div>
            <div>
              <dt className="font-bold text-charcoal">Legal Entity</dt>
              <dd>{LEGAL_CONFIG.legalEntityName}</dd>
            </div>
            <div>
              <dt className="font-bold text-charcoal">Grievance Officer</dt>
              <dd>{LEGAL_CONFIG.grievanceOfficerName}</dd>
            </div>
            <div>
              <dt className="font-bold text-charcoal">Jurisdiction</dt>
              <dd>{LEGAL_CONFIG.jurisdictionCity}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border-2 border-gold bg-burgundy p-7 text-white shadow-sm">
          <h3 className="font-heading text-base font-bold text-gold">Official Channels</h3>
          <p className="mt-2 font-body text-xs leading-relaxed text-blush-bg">
            Connect with {BRAND.mentorName} and our {BRAND.community} on Instagram and YouTube.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:text-gold"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              Instagram
            </a>
            <a
              href={BRAND.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:text-gold"
            >
              <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
              YouTube
            </a>
          </div>
        </div>
      </aside>
    </div>
  );

  const renderAboutUs = () => (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
      <div className="rounded-3xl border border-stone-border bg-white p-7 shadow-sm sm:p-9 lg:col-span-8">
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          About {LEGAL_CONFIG.organizationName}
        </h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-body sm:text-[15px]">
          {LEGAL_CONFIG.organizationName} is an online fashion education institute founded and led
          by <strong className="font-semibold text-charcoal">{BRAND.mentorName}</strong> (
          {BRAND.mentorInstagramHandle}), a {BRAND.role} with {BRAND.experience} in fashion
          designing, pattern making, and garment construction.
        </p>
        <p className="mt-4 font-body text-sm leading-relaxed text-body sm:text-[15px]">
          Our curriculum breaks down technical pattern-drafting formulas into clear, repeatable
          steps—helping homemakers, home tailors, boutique owners, and aspiring fashion designers
          draft well-fitted kurtis and custom garments with confidence.
        </p>
        <blockquote className="mt-6 rounded-2xl border border-blush-border bg-cream p-5 font-body text-sm italic font-medium leading-relaxed text-burgundy">
          “{BRAND.mission}”
        </blockquote>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={MASTERCLASS_URL}
            className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-burgundy-hover"
          >
            Explore the Masterclass
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/contact-us')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-burgundy/40 bg-white px-6 py-3 font-heading text-sm font-semibold text-burgundy transition-colors hover:border-burgundy hover:bg-blush-bg/40"
          >
            Contact Us
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center rounded-3xl border-2 border-gold bg-forest p-7 text-center text-white shadow-md lg:col-span-4">
        <div className="rounded-full border-2 border-dashed border-gold p-2.5">
          <div className="rounded-full border-4 border-white bg-teal-ring p-0.5">
            <img
              src="/images/saranya-mentor-navy.jpg"
              alt={BRAND.mentorName}
              className="h-44 w-44 rounded-full object-cover object-top"
            />
          </div>
        </div>
        <h3 className="mt-5 font-heading text-xl font-bold text-gold">{BRAND.mentorName}</h3>
        <p className="mt-1 font-body text-xs font-semibold text-mint">
          {BRAND.mentorInstagramHandle}
        </p>
        <p className="mt-2 font-body text-xs leading-relaxed text-white/90">{BRAND.role}</p>
        <p className="mt-1 font-body text-xs font-bold text-white">{BRAND.experience}</p>
        <span className="mt-4 inline-flex rounded-full bg-gold px-3.5 py-1 font-heading text-[11px] font-extrabold text-burgundy uppercase">
          {BRAND.community}
        </span>
      </div>
    </div>
  );

  const renderPolicyDoc = (
    docKey: Exclude<ComplianceRoute, '/pricing' | '/contact-us' | '/about-us'>,
  ) => {
    const doc = LEGAL_DOCUMENTS[docKey];
    return (
      <div className="mt-8 rounded-3xl border border-stone-border bg-white p-7 shadow-sm sm:p-10">
        <div className="space-y-7">
          {doc.sections.map((section) => (
            <section
              key={section.heading}
              className="border-b border-stone-border/70 pb-6 last:border-b-0 last:pb-0"
            >
              <h2 className="font-heading text-lg font-bold text-burgundy sm:text-xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((p) => (
                <p
                  key={p}
                  className="mt-3 font-noto text-sm leading-relaxed text-body sm:text-[15px]"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-2 pl-1">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span
                        className="font-noto mt-1 shrink-0 text-xs leading-none text-amber"
                        aria-hidden="true"
                      >
                        ✦
                      </span>
                      <span className="font-noto text-sm leading-relaxed text-body">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    );
  };

  let eyebrow = 'Information';
  let title = '';
  let summary = '';

  if (route === '/pricing') {
    eyebrow = 'Transparent Fees';
    title = 'Pricing & Programs';
    summary = `Current workshop and digital education program pricing for ${LEGAL_CONFIG.organizationName}.`;
  } else if (route === '/contact-us') {
    eyebrow = 'Support & Grievance Redressal';
    title = 'Contact Us';
    summary = `Official support, business contact details, and grievance redressal channel for ${LEGAL_CONFIG.organizationName}.`;
  } else if (route === '/about-us') {
    eyebrow = 'Our Story & Mission';
    title = 'About Us';
    summary = `Learn more about ${LEGAL_CONFIG.organizationName} and founder ${BRAND.mentorName}.`;
  } else {
    eyebrow = LEGAL_DOCUMENTS[route].eyebrow;
    title = LEGAL_DOCUMENTS[route].title;
    summary = LEGAL_DOCUMENTS[route].summary;
  }

  return (
    <main className="drafting-grid-bg min-h-[70vh] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <BackToHomeButton onNavigate={onNavigate} />

        <div className="mt-7">
          <p className="font-heading text-xs font-bold tracking-[0.12em] text-berry uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            {title}
          </h1>
          <div className="mt-4">
            <span className="split-bar-light" aria-hidden="true" />
          </div>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-muted sm:text-[15px]">
            {summary}
          </p>
          {route !== '/pricing' && route !== '/about-us' && (
            <p className="mt-2 font-body text-xs font-medium text-stone-muted">
              Last updated: {LEGAL_CONFIG.effectiveDate}
            </p>
          )}
        </div>

        {route === '/pricing' && renderPricing()}
        {route === '/contact-us' && renderContact()}
        {route === '/about-us' && renderAboutUs()}
        {(route === '/privacy-policy' ||
          route === '/terms' ||
          route === '/cancellation-refund-policy') &&
          renderPolicyDoc(route)}

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-stone-border pt-6">
          <BackToHomeButton onNavigate={onNavigate} />
          <a
            href={`mailto:${LEGAL_CONFIG.supportEmail}`}
            className="font-body text-xs font-semibold text-burgundy hover:underline"
          >
            {LEGAL_CONFIG.supportEmail}
          </a>
        </div>
      </div>
    </main>
  );
}
