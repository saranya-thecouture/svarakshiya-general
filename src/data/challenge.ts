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
  summary: string;
  lessons: ChallengeLesson[];
}

export interface BonusResource {
  number: number;
  title: string;
  value: string;
}

export interface PlatformFeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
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

export const CHALLENGE_MODULES: ChallengeModule[] = [
  {
    id: 'measurements-drafting',
    number: '01',
    dayRange: 'Days 1–7',
    title: 'Measurements & Drafting',
    summary:
      'Build rock-solid drafting accuracy using real body measurements, balanced bodice blocks, and proper seam allowances.',
    lessons: [
      { day: 1, title: 'Taking Body Measurements', hasResources: 2 },
      { day: 2, title: 'Reading a Measurement Chart', hasResources: 1 },
      { day: 3, title: 'Drafting the Front Bodice' },
      { day: 4, title: 'Drafting the Back Bodice' },
      { day: 5, title: 'Drafting the Sleeve Block' },
      { day: 6, title: 'Adding Seam Allowance' },
      { day: 7, title: 'Live Q&A Session', isLiveQa: true },
    ],
  },
  {
    id: 'cutting-stitching',
    number: '02',
    dayRange: 'Days 8–14',
    title: 'Cutting & Stitching',
    summary:
      'Move cleanly from paper pattern to fabric with smart layout planning, crisp cutting, clean seams, and pressing habits.',
    lessons: [
      { day: 8, title: 'Choosing and Prepping Fabric' },
      { day: 9, title: 'Laying Out and Pinning the Pattern' },
      { day: 10, title: 'Cutting with Clean Edges' },
      { day: 11, title: 'Shoulder and Side Seams' },
      { day: 12, title: 'Setting In the Sleeve' },
      { day: 13, title: 'Pressing as You Sew' },
      { day: 14, title: 'Live Q&A Session', isLiveQa: true },
    ],
  },
  {
    id: 'necklines-finishing',
    number: '03',
    dayRange: 'Days 15–21',
    title: 'Necklines, Sleeves & Finishing',
    summary:
      'Elevate every kurti to boutique quality with neat necklines, bindings, hems, side slits, closures, and final presentation.',
    lessons: [
      { day: 15, title: 'Drafting a Round Neckline' },
      { day: 16, title: 'Facings and Bias Binding' },
      { day: 17, title: 'Sleeve Hems and Cuffs' },
      { day: 18, title: 'Side Slits and Hemline' },
      { day: 19, title: 'Hooks, Buttons and Closures' },
      { day: 20, title: 'Final Press and Photo Showcase' },
      { day: 21, title: 'Live Q&A Session', isLiveQa: true },
    ],
  },
];

export const CHALLENGE_BONUSES: BonusResource[] = [
  { number: 1, title: 'Sewing Tools Knowledge', value: '₹999' },
  { number: 2, title: 'Body Measurement Video', value: '₹1,499' },
  { number: 3, title: 'Sewing Machine Knowledge', value: '₹1,999' },
  { number: 4, title: 'Machine Basic Stitches', value: '₹999' },
  { number: 5, title: 'Hooks & Eyes Guide', value: '₹499' },
  { number: 6, title: 'Essential Hand Stitches', value: '₹999' },
  { number: 7, title: 'Professional Hemming', value: '₹999' },
  { number: 8, title: 'Fabric Grainline Masterclass', value: '₹999' },
  { number: 9, title: 'Learning Community Access', value: '₹1,999' },
  { number: 10, title: 'Three Live Mentor Q&As', value: '₹4,000' },
];

export const MASTERCLASS_BONUSES: BonusResource[] = [
  { number: 1, title: "Women's Standard Body Measurement Chart", value: '₹1,499' },
  { number: 2, title: 'Professional Body Measurement Guide', value: '₹999' },
  { number: 3, title: 'Kurti Pattern Drafting Formula Handbook', value: '₹1,999' },
  { number: 4, title: 'Pattern Marking & Symbols Guide', value: '₹999' },
  { number: 5, title: 'Kurti Fabric Calculation Master Chart', value: '₹1,499' },
];

export const PLATFORM_FEATURES: PlatformFeatureItem[] = [
  {
    id: 'lessons',
    tag: 'Courses',
    title: 'Structured Day-by-Day Video Lessons',
    description:
      'Follow 3 focused modules and 21 guided lectures at your own pace with clean module navigation and continue-learning resume.',
  },
  {
    id: 'progress',
    tag: 'Dashboard',
    title: 'Personal Progress Tracking',
    description:
      'Track completion percentage across every module and lecture so you always know what you have finished and what comes next.',
  },
  {
    id: 'resources',
    tag: 'Downloads',
    title: 'Charts, Guides & Reference Resources',
    description:
      'Access downloadable measurement charts, pattern-drafting handbooks, and visual references directly inside your course lessons.',
  },
  {
    id: 'community',
    tag: 'Community',
    title: 'Private Feed & Weekly Channels',
    description:
      'Post your drafts, ask fit questions, and connect inside dedicated spaces: Announcements, Challenge, Week 1, Week 2, and Week 3.',
  },
  {
    id: 'messages',
    tag: 'Mentorship',
    title: 'Direct Messages & Live Q&A Access',
    description:
      'Clarify armhole, neckline, and stitching doubts directly with mentors and join live Q&A sessions at the end of every module.',
  },
  {
    id: 'support',
    tag: 'Support',
    title: 'Dedicated Learner Support Hub',
    description:
      'Built-in Support navigation and notifications keep workshop announcements, updates, and account help organized in one place.',
  },
];
