export interface ChallengeLesson {
  day: number;
  title: string;
  hasResources?: number;
  isLiveQa?: boolean;
}

export interface ChallengeModule {
  id: string;
  number: string;
  dayRange: string;
  title: string;
  weekLabel: string;
  outcome: string;
  summary: string;
  lessons: ChallengeLesson[];
}

export interface BonusResource {
  number: number;
  title: string;
  value: string;
  whenItHelps?: string;
}

export interface BonusGroup {
  id: string;
  title: string;
  items: BonusResource[];
}

export interface LearningJourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface ChallengeFaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

/**
 * Public display pricing for the 21-Day Kurti Mastery Challenge.
 * Do NOT expose private webinar-attendee discount pricing on the public website.
 */
export const CHALLENGE_PRICING = {
  courseValue: '₹7,999/-',
  bonusTotalValue: '₹14,991/-',
  strikethroughValue: '₹22,990/-',
  actualPrice: '₹7,999/-',
  bonusCount: 10,
} as const;

export const CHALLENGE_FORMAT_SUMMARY =
  '18 recorded lessons + 3 Live Q&A sessions on Zoom (45 days access)';

export const CHALLENGE_MODULES: ChallengeModule[] = [
  {
    id: 'measurements-drafting',
    number: '01',
    dayRange: 'Days 1–7',
    weekLabel: 'Week 1',
    title: 'Measurements & Drafting',
    outcome: 'Draft the pattern from your own measurements.',
    summary:
      'Build drafting accuracy using real body measurements, balanced front and back bodice blocks, a sleeve block, and seam allowances.',
    lessons: [
      { day: 1, title: 'Taking Body Measurements', hasResources: 2 },
      { day: 2, title: 'Reading a Measurement Chart', hasResources: 1 },
      { day: 3, title: 'Drafting the Front Bodice' },
      { day: 4, title: 'Drafting the Back Bodice' },
      { day: 5, title: 'Drafting the Sleeve Block' },
      { day: 6, title: 'Adding Seam Allowance' },
      { day: 7, title: 'Live Q&A Session (Zoom)', isLiveQa: true },
    ],
  },
  {
    id: 'cutting-stitching',
    number: '02',
    dayRange: 'Days 8–14',
    weekLabel: 'Week 2',
    title: 'Cutting & Stitching',
    outcome: 'Cut and assemble the kurti cleanly on fabric.',
    summary:
      'Move from paper pattern to fabric with smart layout planning, clean cutting, balanced seams, sleeve setting, and pressing habits.',
    lessons: [
      { day: 8, title: 'Choosing and Prepping Fabric' },
      { day: 9, title: 'Laying Out and Pinning the Pattern' },
      { day: 10, title: 'Cutting with Clean Edges' },
      { day: 11, title: 'Shoulder and Side Seams' },
      { day: 12, title: 'Setting In the Sleeve' },
      { day: 13, title: 'Pressing as You Sew' },
      { day: 14, title: 'Live Q&A Session (Zoom)', isLiveQa: true },
    ],
  },
  {
    id: 'necklines-finishing',
    number: '03',
    dayRange: 'Days 15–21',
    weekLabel: 'Week 3',
    title: 'Necklines, Sleeves & Finishing',
    outcome: 'Finish the neckline, sleeves and hem cleanly.',
    summary:
      'Complete your kurti with neat necklines, bindings, sleeve hems, side slits, closures, and a final press.',
    lessons: [
      { day: 15, title: 'Drafting a Round Neckline' },
      { day: 16, title: 'Facings and Bias Binding' },
      { day: 17, title: 'Sleeve Hems and Cuffs' },
      { day: 18, title: 'Side Slits and Hemline' },
      { day: 19, title: 'Hooks, Buttons and Closures' },
      { day: 20, title: 'Final Press and Photo Showcase' },
      { day: 21, title: 'Live Q&A Session (Zoom)', isLiveQa: true },
    ],
  },
];

export const CHALLENGE_BONUSES: BonusResource[] = [
  {
    number: 1,
    title: 'Sewing Tools Knowledge',
    value: '₹999',
    whenItHelps: 'Before you begin, when gathering and preparing core drafting and sewing tools.',
  },
  {
    number: 2,
    title: 'Body Measurement Video',
    value: '₹1,499',
    whenItHelps: 'At the start of Week 1, to take consistent measurements before drafting.',
  },
  {
    number: 3,
    title: 'Sewing Machine Knowledge',
    value: '₹1,999',
    whenItHelps: 'When setting up your sewing machine before moving from paper to fabric.',
  },
  {
    number: 4,
    title: 'Machine Basic Stitches',
    value: '₹999',
    whenItHelps: 'When practising clean foundational stitching before assembling seams.',
  },
  {
    number: 5,
    title: 'Hooks & Eyes Guide',
    value: '₹499',
    whenItHelps: 'During Week 3, when finishing neckline or placket closures securely.',
  },
  {
    number: 6,
    title: 'Essential Hand Stitches',
    value: '₹999',
    whenItHelps: 'Whenever basting, tacking, or neat hand-finishing is needed off the machine.',
  },
  {
    number: 7,
    title: 'Professional Hemming',
    value: '₹999',
    whenItHelps: 'At the finishing stage, for crisp and even sleeve and kurti hems.',
  },
  {
    number: 8,
    title: 'Fabric Grainline Masterclass',
    value: '₹999',
    whenItHelps: 'In Week 2, when preparing fabric and aligning your pattern before cutting.',
  },
  {
    number: 9,
    title: 'Learning Community Access',
    value: '₹1,999',
    whenItHelps:
      'For 45 days across the Challenge, inside Announcements, Challenge, and Week 1–3 channels.',
  },
  {
    number: 10,
    title: 'Three Live Mentor Q&As',
    value: '₹4,000',
    whenItHelps: 'On Days 7, 14, and 21 via Zoom to clear unresolved fitting questions live.',
  },
];

export const CHALLENGE_BONUS_GROUPS: BonusGroup[] = [
  {
    id: 'setup-tools',
    title: 'Setup & Sewing Fundamentals',
    items: [CHALLENGE_BONUSES[0], CHALLENGE_BONUSES[2], CHALLENGE_BONUSES[3]],
  },
  {
    id: 'measurements-fabric',
    title: 'Measurements & Fabric Prep',
    items: [CHALLENGE_BONUSES[1], CHALLENGE_BONUSES[7]],
  },
  {
    id: 'finishing',
    title: 'Hand-Finishing & Closures',
    items: [CHALLENGE_BONUSES[4], CHALLENGE_BONUSES[5], CHALLENGE_BONUSES[6]],
  },
  {
    id: 'community-mentorship',
    title: 'Community & Live Mentor Support',
    items: [CHALLENGE_BONUSES[8], CHALLENGE_BONUSES[9]],
  },
];

export const MASTERCLASS_BONUSES: BonusResource[] = [
  {
    number: 1,
    title: "Women's Standard Body Measurement Chart",
    value: '₹1,499',
    whenItHelps: 'XS–XXL reference measurements',
  },
  {
    number: 2,
    title: 'Professional Body Measurement Guide',
    value: '₹999',
    whenItHelps: 'Step-by-step measurement reference',
  },
  {
    number: 3,
    title: 'Kurti Pattern Drafting Formula Handbook',
    value: '₹1,999',
    whenItHelps: 'Quick-reference drafting formulas',
  },
  {
    number: 4,
    title: 'Pattern Marking & Symbols Guide',
    value: '₹999',
    whenItHelps: 'Grainlines, darts, notches & allowances',
  },
  {
    number: 5,
    title: 'Kurti Fabric Calculation Master Chart',
    value: '₹1,499',
    whenItHelps: 'Fabric estimates by style and size',
  },
];

export const LEARNING_JOURNEY_STEPS: LearningJourneyStep[] = [
  {
    step: '01',
    title: 'Open the day’s lesson',
    description:
      'Log in to the Svarakshiya Learning Platform, resume where you left off, track module progress, and download attached charts or reference files (such as on Days 1 and 2).',
  },
  {
    step: '02',
    title: 'Practise on paper or fabric',
    description:
      'Draft your bodice and sleeve blocks in Week 1, cut and assemble your kurti in Week 2, and finish the neckline, sleeves, slits, closures, and hem in Week 3.',
  },
  {
    step: '03',
    title: 'Post a fitting question in the weekly channel',
    description:
      'Use the dedicated Week 1, Week 2, Week 3, and Challenge channels — or direct messages — to share progress and ask about armhole, neckline, or seam fit.',
  },
  {
    step: '04',
    title: 'Join the live Q&A on Zoom',
    description:
      'Days 7, 14, and 21 are dedicated Live Q&A sessions on Zoom with Saranya Rambhilash to work through any remaining fitting or stitching doubts.',
  },
];

export const CHALLENGE_FAQS: ChallengeFaqItem[] = [
  {
    id: 'prerequisite',
    question: 'Do I need to attend the 3-Hour Masterclass before joining?',
    answer:
      'No. The 3-Hour Kurti Pattern Making Masterclass is optional and not a prerequisite. You can begin directly with the 21-Day Challenge — Week 1 starts from taking body measurements and reading a measurement chart, backed by foundation bonus guides.',
  },
  {
    id: 'experience-tools',
    question: 'What sewing experience, tools, or sewing machine do I need?',
    answer:
      'The syllabus moves from paper drafting (Week 1) to cutting and sewing (Week 2) and finishing (Week 3), and includes bonus guides covering sewing tools, sewing machine knowledge, and basic stitches. For an exact checklist of recommended tools or whether a specific machine model is suitable, please contact our team before enrolling.',
    linkLabel: 'Ask us on Contact Us',
    linkHref: '/contact-us',
  },
  {
    id: 'daily-time',
    question: 'How much time should I set aside each day?',
    answer:
      'It is a self-paced course, so you can follow along and practise at your own schedule with progress tracking inside the platform. Access to both the course and the community is valid for 45 days from the date of purchase.',
  },
  {
    id: 'language',
    question: 'What language is the Challenge taught in?',
    answer:
      'This course is taught in Tanglish/English, and captions are available in Tanglish/English.',
  },
  {
    id: 'live-qa',
    question: 'How are live Q&A sessions scheduled, and what if I miss one?',
    answer:
      'Days 7, 14, and 21 are dedicated Live Q&A sessions hosted on Zoom (live session only, no separate recorded lesson on those days). Session timings are updated through the WhatsApp Community, and the time zone is IST. Recordings of the live Q&A sessions are not provided.',
  },
  {
    id: 'access-duration',
    question: 'How long do I have access to the Challenge and community?',
    answer:
      'You receive 45 days of access from the date of purchase to both the recorded Challenge lessons and the community channels inside the Svarakshiya Learning Platform.',
  },
  {
    id: 'after-signup',
    question: 'What happens after I create a student account?',
    answer:
      'After signing up on the Svarakshiya Learning Platform, open the Courses tab to find the 21 Day Kurti Mastery Challenge and click “Unlock Course” to purchase it. Creating an account itself is separate from purchasing the course.',
    linkLabel: 'Contact support',
    linkHref: '/contact-us',
  },
  {
    id: 'refunds',
    question: 'What is the cancellation and refund policy?',
    answer:
      'Because workshops and digital courses are delivered online, confirmed registrations and digital course purchases are generally non-refundable once payment is completed and access details are issued. Duplicate payments, debits without order confirmation, or cancellations solely by Svarakshiya Institute of Fashion Technology qualify for refunds via Razorpay within 5–7 business days.',
    linkLabel: 'Read Cancellation & Refund Policy',
    linkHref: '/cancellation-refund-policy',
  },
];
