import { BLOUSE_MASTERCLASS_META } from '../data/blouseMasterclass';
import { CHALLENGE_PRICING } from '../data/challenge';
import { BLOUSE_MASTERCLASS_ROUTE, BRAND, CHALLENGE_ROUTE, MASTERCLASS_URL } from './platform';

export type ComplianceRoute =
  | '/pricing'
  | '/privacy-policy'
  | '/terms'
  | '/cancellation-refund-policy'
  | '/contact-us'
  | '/about-us';

export const COMPLIANCE_ROUTES: readonly ComplianceRoute[] = [
  '/pricing',
  '/privacy-policy',
  '/terms',
  '/cancellation-refund-policy',
  '/contact-us',
  '/about-us',
];

/**
 * Configurable business entity & Razorpay KYC compliance details.
 * Update bracketed placeholders before submitting for live Razorpay review.
 */
export const LEGAL_CONFIG = {
  organizationName: BRAND.name,
  legalEntityName: '[Registered Legal / Business Entity Name]',
  operatingAddress: '[Registered Operating Address, City, State, PIN Code, India]',
  supportEmail: BRAND.supportEmail,
  supportPhone: '[Support Phone / WhatsApp Number, e.g. +91-XXXXXXXXXX]',
  supportHours: 'Monday to Saturday, 10:00 AM – 6:00 PM IST',
  grievanceOfficerName: '[Grievance Officer Name]',
  jurisdictionCity: '[City, State, India]',
  effectiveDate: 'December 17, 2026',
  currency: 'INR',
} as const;

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PricingTier {
  name: string;
  badge: string;
  priceDisplay: string;
  anchorDisplay?: string;
  billingNote: string;
  description: string;
  features: string[];
  status: 'available' | 'featured';
  ctaLabel: string;
  ctaHref?: string;
  internalRoute?: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: '3-Hour Kurti Pattern Making Masterclass',
    badge: 'Live Online Workshop',
    priceDisplay: '₹199/-',
    anchorDisplay: '₹1,299/-',
    billingNote:
      'One-time registration fee • Inclusive of applicable taxes (or as displayed at checkout)',
    description:
      'An interactive 3-hour live Zoom masterclass designed to help learners understand accurate body measurements, professional kurti pattern drafting, and custom-fit construction techniques.',
    features: [
      '3 hours of step-by-step live instruction with Saranya Rambhilash',
      'Body measurement, back/front kurti drafting, and sleeve clarity',
      'Live Q&A to resolve individual fitting and armhole doubts',
      '5 attendance bonus guides (Worth ₹6,995/-) delivered after live session',
    ],
    status: 'available',
    ctaLabel: 'Explore the Masterclass',
    ctaHref: MASTERCLASS_URL,
  },
  {
    name: '21-Day Kurti Mastery Challenge',
    badge: 'Live on Learning Platform',
    priceDisplay: CHALLENGE_PRICING.actualPrice,
    anchorDisplay: CHALLENGE_PRICING.strikethroughValue,
    billingNote: `Complete program value ${CHALLENGE_PRICING.strikethroughValue} • Includes 21-day curriculum + ${CHALLENGE_PRICING.bonusCount} Bonus Resources worth ${CHALLENGE_PRICING.bonusTotalValue} — Free`,
    description:
      'A three-week guided challenge covering kurti measurements, drafting, cutting, stitching, and finishing inside the Svarakshiya Learning Platform, with 45 days of lesson and community access.',
    features: [
      '3 structured modules — 18 recorded lessons + 3 Live Q&A sessions on Zoom',
      '45 days of access to recorded lessons and community channels (Week 1–3)',
      'Downloadable measurement charts, handbooks & reference resources',
      '10 bonus resources worth ₹14,991/- included free',
    ],
    status: 'featured',
    ctaLabel: 'Explore 21-Day Challenge',
    internalRoute: CHALLENGE_ROUTE,
  },
  {
    name: '2-Day Live Blouse Masterclass',
    badge: 'Live Zoom • 9 & 10 Jan 2027',
    priceDisplay: BLOUSE_MASTERCLASS_META.actualPrice,
    anchorDisplay: BLOUSE_MASTERCLASS_META.strikethroughValue,
    billingNote: `Deep Neck – 3-Dart Choli Blouse • Live on Zoom (IST) • Bonus worth ${BLOUSE_MASTERCLASS_META.bonusTotalValue} — Free • 60-day recording access`,
    description:
      'A focused two-day technical masterclass covering measurements, contouring, 3-dart cup drafting, fabric cutting, construction, and finishing for a Deep Neck 3-Dart Choli Blouse.',
    features: [
      'Two live Zoom sessions in Tanglish & English (Beginner to Advanced)',
      `Bonus worth ${BLOUSE_MASTERCLASS_META.bonusTotalValue} — Free (5 technical resources, 2-Month Learning Community Access & Mentor Support)`,
      '60-day recording access to revisit both sessions',
    ],
    status: 'available',
    ctaLabel: 'Explore Blouse Masterclass',
    internalRoute: BLOUSE_MASTERCLASS_ROUTE,
  },
];

export const LEGAL_DOCUMENTS: Record<
  Exclude<ComplianceRoute, '/pricing' | '/contact-us' | '/about-us'>,
  {
    title: string;
    eyebrow: string;
    summary: string;
    sections: LegalSection[];
  }
> = {
  '/privacy-policy': {
    eyebrow: 'Legal & Data Protection',
    title: 'Privacy Policy',
    summary: `How ${LEGAL_CONFIG.organizationName} collects, uses, stores, and safeguards personal information across our website, live workshops, and digital learning platform.`,
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          `When you register for a live workshop, enroll in a digital course, or contact ${LEGAL_CONFIG.organizationName}, we may collect your full name, email address, WhatsApp or mobile phone number, experience level, billing details, and basic device or browser information.`,
        ],
        bullets: [
          'Contact details used to deliver workshop links, course credentials, bonuses, and support responses.',
          'Transaction reference IDs and payment confirmation status provided by our payment partner (Razorpay). We do not collect or store full debit/credit card numbers, CVVs, UPI PINs, or net-banking passwords on our servers.',
          'Optional anonymous usage analytics via Google Analytics 4 (only when enabled) to improve site usability and curriculum clarity.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        bullets: [
          'Process registrations, verify payments, and issue enrolment receipts.',
          'Send essential session reminders, live joining links, student community invitations, and digital bonus materials.',
          'Respond to learner questions, technical issues, and refund/billing requests.',
          'Comply with applicable Indian tax, accounting, and legal obligations.',
        ],
      },
      {
        heading: '3. Payment Processing & Third-Party Services',
        paragraphs: [
          'All online payments are processed securely through Razorpay Software Private Limited (or authorized payment gateways) using encrypted HTTPS connections. Third-party service providers such as Zoom (live workshops), email delivery services, and cloud hosting providers process data strictly to deliver the educational services you requested.',
          'We never sell, rent, or trade your personal information to third-party advertisers.',
        ],
      },
      {
        heading: '4. Cookies & Local Storage',
        paragraphs: [
          'Our website may use essential browser storage and, where configured, Google Analytics cookies to understand aggregate traffic and page views. You may disable non-essential cookies anytime through your browser settings.',
        ],
      },
      {
        heading: '5. Data Retention & Security',
        paragraphs: [
          'We retain personal data only as long as necessary to provide enrolled courses, maintain student support records, and fulfill statutory financial record-keeping requirements. Reasonable administrative and technical safeguards are used to protect your information against unauthorized access or disclosure.',
        ],
      },
      {
        heading: '6. Your Rights & Contact',
        paragraphs: [
          `You may request access to, correction of, or deletion of your personal data (subject to legal retention obligations) by writing to ${LEGAL_CONFIG.supportEmail}.`,
          `Grievance Officer: ${LEGAL_CONFIG.grievanceOfficerName} • Address: ${LEGAL_CONFIG.operatingAddress}`,
        ],
      },
    ],
  },
  '/terms': {
    eyebrow: 'Legal Agreement',
    title: 'Terms & Conditions',
    summary: `Terms governing your access to ${LEGAL_CONFIG.organizationName} websites, live workshops, digital pattern-making guides, and the Svarakshiya Learning Platform.`,
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          `By accessing svarakshiya.com, registering for any workshop, or purchasing any digital program from ${LEGAL_CONFIG.organizationName} (${LEGAL_CONFIG.legalEntityName}), you agree to be bound by these Terms & Conditions, our Privacy Policy, and our Cancellation & Refund Policy.`,
        ],
      },
      {
        heading: '2. Educational Services & Delivery',
        bullets: [
          'All offerings are online educational services delivered digitally via live video sessions (such as Zoom), downloadable PDF guides, and/or the Svarakshiya Learning Platform.',
          'Live workshop joining details and official WhatsApp community links are sent to the registered email/WhatsApp contact after payment confirmation.',
          'Digital bonuses listed for live masterclasses are shared upon completing attendance of the scheduled live session, unless otherwise stated on the registration page.',
          'No physical books, garments, or tailoring tools are shipped unless explicitly specified in a separate product listing.',
        ],
      },
      {
        heading: '3. Pricing & Payments',
        paragraphs: [
          'All prices are listed in Indian Rupees (INR / ₹) unless explicitly stated otherwise for international checkouts. Promotional workshop pricing may change for future batches without prior notice, though confirmed paid orders remain honored at the amount paid during checkout.',
        ],
      },
      {
        heading: '4. Intellectual Property & Personal Use',
        paragraphs: [
          `All workshop content, video lessons, pattern-drafting formulas, PDF handbooks, charts, presentations, and brand assets belong exclusively to ${LEGAL_CONFIG.organizationName} and ${BRAND.mentorName}.`,
        ],
        bullets: [
          'Enrollment grants a single, non-transferable, personal license to learn and apply the techniques for your own tailoring or boutique work.',
          'Recording, screen-capturing, reselling, sharing login credentials, uploading to public groups, or redistributing our charts, videos, or formulas is strictly prohibited.',
        ],
      },
      {
        heading: '5. Learner Conduct & Account Access',
        paragraphs: [
          'We reserve the right to suspend or revoke access without refund if a participant engages in abusive conduct toward mentors or fellow learners, shares unauthorized joining links, or violates intellectual property restrictions.',
        ],
      },
      {
        heading: '6. Limitation of Liability & Disclaimer',
        paragraphs: [
          'Our programs teach practical garment-making and pattern-drafting techniques; individual results depend on each learner’s practice, measurements, tools, and execution. To the fullest extent permitted by law, our aggregate liability for any claim arising out of a purchase is limited to the fee actually paid by you for that specific program.',
        ],
      },
      {
        heading: '7. Governing Law & Disputes',
        paragraphs: [
          `These Terms are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of ${LEGAL_CONFIG.jurisdictionCity}. For questions, contact ${LEGAL_CONFIG.supportEmail}.`,
        ],
      },
    ],
  },
  '/cancellation-refund-policy': {
    eyebrow: 'Billing & Refunds',
    title: 'Cancellation & Refund Policy',
    summary: `Clear cancellation, batch-transfer, and refund guidelines for live online workshops and digital courses offered by ${LEGAL_CONFIG.organizationName}.`,
    sections: [
      {
        heading: '1. Digital Workshops & Instant Digital Access',
        paragraphs: [
          `Because ${LEGAL_CONFIG.organizationName} delivers live online workshops (with reserved seat capacity) and digital learning resources (drafting charts, handbooks, and recorded courses), all confirmed registrations and digital course purchases are generally non-refundable once payment is completed and joining instructions or digital access are issued.`,
        ],
      },
      {
        heading: '2. Eligible Refund Cases',
        bullets: [
          'Duplicate or accidental multiple payments for the same batch/program (verified via Razorpay transaction ID).',
          'Payment debited from your bank/UPI/card account without successful order confirmation or seat allocation.',
          'Cancellation of a scheduled live masterclass or program solely by Svarakshiya Institute of Fashion Technology without offering an alternate rescheduled batch.',
        ],
      },
      {
        heading: '3. Rescheduling & Batch Transfers',
        paragraphs: [
          'If you face an unavoidable emergency before a live workshop begins, please email us at least 24 hours prior to the session start time. At our discretion, we may offer a one-time transfer to the next available live batch.',
        ],
      },
      {
        heading: '4. Missed Live Sessions & Recordings',
        paragraphs: [
          'For live masterclasses explicitly marked as non-recorded (no replay), missing a live session after joining instructions were delivered does not qualify for a refund. Please double-check your spam/promotions folder for confirmation emails before the workshop begins.',
        ],
      },
      {
        heading: '5. Refund Processing Timeline',
        paragraphs: [
          'Approved refunds are initiated back to the original payment method via Razorpay within 5–7 business days of verification. Depending on your bank or card issuer (including international cards), the credit may take an additional 3–7 business days to reflect.',
        ],
      },
      {
        heading: '6. How to Request Help',
        paragraphs: [
          `Email ${LEGAL_CONFIG.supportEmail} with your registered name, email address, phone number, program name, and Razorpay Payment ID. Our team responds during ${LEGAL_CONFIG.supportHours}.`,
        ],
      },
    ],
  },
};
