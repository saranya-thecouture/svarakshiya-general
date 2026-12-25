export interface KurtiMasterclassStage {
  id: 'measurements' | 'drafting' | 'custom-fit';
  step: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  points: readonly string[];
}

export interface KurtiMasterclassFaq {
  id: string;
  question: string;
  answer: string;
}

export const KURTI_MASTERCLASS_META = {
  title: '3-Hour Live Kurti Pattern Making Masterclass',
  subtitle: 'Draft Perfect-Fit Kurtis to Your Exact Measurements',
  duration: '3-Hour Live Online Workshop',
  delivery: 'Live on Zoom',
  language: 'Tanglish & English',
  priceDisplay: '₹199/-',
  amountInr: 199,
  strikethroughValue: '₹1,999/-',
  bonusTotalValue: '₹4,999/-',
  heroImage: '/images/saranya-blue-saree.jpg',
  heroImageAlt: 'Saranya Rambhilash — Fashion Educator & Pattern Making Specialist',
  overview:
    'Learn how to take accurate body measurements and draft a custom-fit kurti pattern (back, front & sleeve) step by step—without guesswork or ready-made chart confusion.',
} as const;

export const KURTI_MASTERCLASS_OUTCOMES: readonly string[] = [
  'Eliminate shoulder drop and neckline gaping on custom kurtis',
  'Understand armhole depth and sleeve cap balance formulas clearly',
  'Draft front, back, and sleeve patterns to any individual body size',
  'Get live Q&A clarity directly from Saranya Rambhilash during the session',
];

export const KURTI_MASTERCLASS_STAGES: readonly KurtiMasterclassStage[] = [
  {
    id: 'measurements',
    step: 'Hour 1',
    title: 'Master Accurate Body Measurements',
    summary:
      'Learn exact landmark placement and measurement techniques so every pattern draft starts with reliable numbers.',
    image: '/images/learn-measurements.jpg',
    alt: 'Taking accurate body measurements on a dress form',
    points: [
      'Bust, waist, hip, shoulder & armhole landmark accuracy',
      'Ease allowances for comfort and clean drape',
      'Avoiding the top 5 measurement mistakes beginners make',
    ],
  },
  {
    id: 'drafting',
    step: 'Hour 2',
    title: 'Step-by-Step Kurti Pattern Drafting',
    summary:
      'Follow the complete blueprint from back bodice and front neckline balance to armhole & sleeve drafting.',
    image: '/images/learn-drafting.jpg',
    alt: 'Drafting a kurti paper pattern on grid paper',
    points: [
      'Back & front bodice drafting with armhole formula: (Bust / 6) + 1',
      'Neckline width, depth & shoulder slope calculations',
      'Balanced sleeve drafting that sets cleanly without pulling',
    ],
  },
  {
    id: 'custom-fit',
    step: 'Hour 3',
    title: 'Custom Fit Adjustments & Live Q&A',
    summary:
      'Adapt the master draft for different body proportions and resolve your real-world stitching & fitting doubts live.',
    image: '/images/learn-custom-fit.jpg',
    alt: 'Finished custom-fit embroidered kurti',
    points: [
      'Fixing tight armholes, back creases, and shoulder slip',
      'Adapting the draft across sizes XS to XXL+',
      'Dedicated live mentor Q&A + bonus resource walkthrough',
    ],
  },
];

export const KURTI_MASTERCLASS_FAQS: readonly KurtiMasterclassFaq[] = [
  {
    id: 'who-should-attend',
    question: 'Who should attend this 3-hour masterclass?',
    answer:
      'Designed for homemakers, beginners, home tailors, and boutique owners who want to draft accurate kurti patterns independently instead of relying on guesswork.',
  },
  {
    id: 'recording',
    question: 'Will I get a recording of the masterclass?',
    answer:
      'We don’t provide recordings for the 3-hour live workshop. We recommend blocking 3 hours on your calendar so you can draft along live and ask questions directly.',
  },
  {
    id: 'how-to-join',
    question: 'How will I join the live session?',
    answer:
      'Once you complete registration, you will receive a confirmation email and an invite to our official Student WhatsApp Community where the Zoom joining link is shared before the session.',
  },
  {
    id: 'bonuses',
    question: 'When will I receive the bonus charts & handbooks?',
    answer:
      'All 4 printable reference guides (Body Measurement Chart, Measurement Guide, Kurti Pattern Drafting Formula Handbook, and Fabric Calculation Master Chart) are delivered after you attend the live session.',
  },
];
