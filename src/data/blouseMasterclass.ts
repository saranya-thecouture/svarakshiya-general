export interface BlouseLessonItem {
  number: number;
  title: string;
}

export interface BlouseDayModule {
  id: 'day-1' | 'day-2';
  dayLabel: string;
  title: string;
  summary: string;
  items: BlouseLessonItem[];
}

export interface BlouseResourceItem {
  number: number;
  title: string;
  whenItHelps: string;
}

export interface BlouseSupportBenefit {
  id: string;
  title: string;
  badge: string;
  description: string;
}

export interface BlouseJourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface BlouseFaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface CountryCodeOption {
  code: string;
  label: string;
  iso: string;
  minDigits: number;
  maxDigits: number;
}

export const BLOUSE_MASTERCLASS_META = {
  title: '2-Day Live Blouse Masterclass',
  subtitle: 'Deep Neck – 3-Dart Choli Blouse',
  dates: '9 & 10 January 2027',
  delivery: 'Live on Zoom',
  timeZone: 'IST',
  recordingAccess: '60-day recording access',
  language: 'Tanglish and English',
  tagline: 'Learn. Master. Excel.',
  overview:
    'A focused, two-day technical masterclass designed to help learners understand the drafting, cutting and construction process for a Deep Neck 3-Dart Choli Blouse.',
  strikethroughValue: '₹14,999/-',
  actualPrice: '₹1,999/-',
  bonusTotalValue: '₹16,298/-',
  bonusSummary:
    'Includes Bonus worth ₹16,298/- — Free (5 technical resources, 2-Month Learning Community Access & Mentor Support)',
  heroImage: '/images/blouse-choli-zari.webp',
  heroImageAlt: 'Burgundy silk Deep Neck 3-Dart Choli Blouse with antique gold zari border',
} as const;

export const BLOUSE_PROBLEMS: readonly string[] = [
  'Tight armhole and uncomfortable arm movement',
  'Loose neckline and neck gaping',
  'Shoulder fall or blouse slipping off the shoulder',
  'Bust tightness and fitting discomfort',
  'Improper cup shape and bust contouring',
];

export const BLOUSE_DAYS: BlouseDayModule[] = [
  {
    id: 'day-1',
    dayLabel: 'Day 1',
    title: 'Measurements & Pattern Drafting',
    summary:
      'Build accurate proportions, understand contouring and 3-dart cup shaping, and draft the complete Deep Neck 3-Dart Choli Blouse pattern.',
    items: [
      { number: 1, title: 'Accurate body measurement techniques' },
      { number: 2, title: 'Blouse drafting calculations' },
      { number: 3, title: 'Understanding fitting and contouring' },
      { number: 4, title: '3-dart cup drafting method' },
      { number: 5, title: 'Complete Deep Neck 3-Dart Choli Blouse pattern drafting' },
      { number: 6, title: 'Contouring techniques' },
    ],
  },
  {
    id: 'day-2',
    dayLabel: 'Day 2',
    title: 'Fabric & Construction',
    summary:
      'Move cleanly from drafted pattern to fabric with smart preparation, accurate cutting, balanced construction, and neat finishing methods.',
    items: [
      { number: 7, title: 'Understanding fabric placement' },
      { number: 8, title: 'Fabric preparation techniques' },
      { number: 9, title: 'Accurate pattern placement and fabric cutting' },
      { number: 10, title: 'Blouse construction techniques' },
      { number: 11, title: 'Proper finishing methods for a professional look' },
    ],
  },
];

export const BLOUSE_RESOURCES: BlouseResourceItem[] = [
  {
    number: 1,
    title: 'Professional Body Measurement Guide',
    whenItHelps: 'Take consistent, accurate body measurements before starting your draft.',
  },
  {
    number: 2,
    title: 'Standard Blouse Measurement Chart',
    whenItHelps: 'Quick-reference sizing baseline to cross-check your blouse calculations.',
  },
  {
    number: 3,
    title: '3 Sleeves Design & Drafting Guide',
    whenItHelps: 'Explore three sleeve styles to pair cleanly with your drafted blouse.',
  },
  {
    number: 4,
    title: 'Neck Design Variations Guide',
    whenItHelps: 'Adapt neckline shapes while maintaining balanced shoulder fit.',
  },
  {
    number: 5,
    title: 'Complete Blouse Construction Handbook',
    whenItHelps: 'Step-by-step reference covering cutting, construction, and finishing.',
  },
];

export const BLOUSE_SUPPORT_BENEFITS: BlouseSupportBenefit[] = [
  {
    id: 'community',
    title: '2-Month Learning Community Access',
    badge: '2 Months',
    description:
      'Stay connected with fellow learners and receive masterclass updates throughout your two-month community access.',
  },
  {
    id: 'mentor-support',
    title: 'Mentor Support via WhatsApp',
    badge: 'Course Validity',
    description:
      'Mentor support is provided via WhatsApp throughout the validity of your enrolled course.',
  },
  {
    id: 'recordings',
    title: '60-Day Recording Access',
    badge: '60 Days',
    description:
      'Revisit both live Zoom demonstrations anytime for 60 days to practise at your own pace.',
  },
];

export const BLOUSE_JOURNEY_STEPS: BlouseJourneyStep[] = [
  {
    step: '01',
    title: 'Attend the live masterclass',
    description: 'Learn the Deep Neck 3-Dart Choli Blouse method over two live Zoom sessions.',
  },
  {
    step: '02',
    title: 'Use the learning resources',
    description: 'Refer to the five guides, handbook and measurement chart for continued practice.',
  },
  {
    step: '03',
    title: 'Join the learning community',
    description: 'Stay connected with the learning community for two months.',
  },
  {
    step: '04',
    title: 'Receive mentor support',
    description: 'Mentor support is provided via WhatsApp throughout the validity of the course.',
  },
  {
    step: '05',
    title: 'Revisit the sessions',
    description: 'Use the class recordings for 60 days to review the demonstrations.',
  },
];

export const BLOUSE_FAQS: BlouseFaqItem[] = [
  {
    id: 'blouse-style',
    question: 'Which blouse style is covered in this masterclass?',
    answer:
      'This focused two-day masterclass covers the complete drafting, cutting, construction, and finishing process for a Deep Neck – 3-Dart Choli Blouse.',
  },
  {
    id: 'dates-timings',
    question: 'When are the live sessions and what is the time zone?',
    answer:
      'The live Zoom sessions take place on 9 & 10 January 2027 (IST). Zoom joining details and session reminders are shared with registered learners via Email and WhatsApp.',
  },
  {
    id: 'recordings',
    question: 'Will I get recordings if I miss a live session?',
    answer:
      'Yes. You receive 60-day recording access so you can revisit both Day 1 and Day 2 demonstrations whenever you practise.',
  },
  {
    id: 'language',
    question: 'What language is the masterclass taught in?',
    answer: 'The masterclass is taught in Tanglish and English.',
  },
  {
    id: 'experience',
    question: 'Do I need prior experience to join?',
    answer:
      'No prior experience is required. The class supports learners from Beginner to Advanced levels, walking step by step from measurements and calculations through construction and finishing.',
  },
  {
    id: 'mentor-support',
    question: 'How is mentor support provided?',
    answer:
      'Mentor support is provided via WhatsApp throughout the validity of the enrolled course, alongside 2-month access to the learning community.',
  },
  {
    id: 'included',
    question: 'What is included with the ₹1,999/- registration?',
    answer:
      'Your enrolment includes the 2-Day Live Blouse Masterclass on Zoom, all five technical learning resources (measurement guide, measurement chart, 3 sleeves guide, neck variations guide, and construction handbook), 2-month learning community access, mentor support via WhatsApp, and 60-day recording access.',
  },
  {
    id: 'refunds',
    question: 'What is the cancellation and refund policy?',
    answer:
      'Because live online workshops and digital learning resources are delivered digitally with reserved capacity, confirmed registrations are generally non-refundable once payment is completed and joining instructions are issued. Eligible cases (duplicate payments, debits without confirmation, or cancellations solely by Svarakshiya Institute of Fashion Technology) are refunded via Razorpay within 5–7 business days.',
    linkLabel: 'Read Cancellation & Refund Policy',
    linkHref: '/cancellation-refund-policy',
  },
];

export const COUNTRY_CODES: CountryCodeOption[] = [
  { code: '+91', label: 'India (+91)', iso: 'IN', minDigits: 10, maxDigits: 10 },
  { code: '+1', label: 'USA / Canada (+1)', iso: 'US', minDigits: 10, maxDigits: 10 },
  { code: '+44', label: 'United Kingdom (+44)', iso: 'GB', minDigits: 10, maxDigits: 11 },
  { code: '+971', label: 'UAE (+971)', iso: 'AE', minDigits: 9, maxDigits: 9 },
  { code: '+65', label: 'Singapore (+65)', iso: 'SG', minDigits: 8, maxDigits: 8 },
  { code: '+60', label: 'Malaysia (+60)', iso: 'MY', minDigits: 9, maxDigits: 10 },
  { code: '+61', label: 'Australia (+61)', iso: 'AU', minDigits: 9, maxDigits: 9 },
  { code: '+94', label: 'Sri Lanka (+94)', iso: 'LK', minDigits: 9, maxDigits: 9 },
  { code: '+974', label: 'Qatar (+974)', iso: 'QA', minDigits: 8, maxDigits: 8 },
  { code: '+966', label: 'Saudi Arabia (+966)', iso: 'SA', minDigits: 9, maxDigits: 9 },
  { code: '+968', label: 'Oman (+968)', iso: 'OM', minDigits: 8, maxDigits: 8 },
  { code: '+965', label: 'Kuwait (+965)', iso: 'KW', minDigits: 8, maxDigits: 8 },
  { code: '+973', label: 'Bahrain (+973)', iso: 'BH', minDigits: 8, maxDigits: 8 },
];
