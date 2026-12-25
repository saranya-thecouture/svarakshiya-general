export const BRAND = {
  name: 'Svarakshiya Institute of Fashion Technology',
  shortName: 'Svarakshiya',
  subtitle: 'INSTITUTE OF FASHION TECHNOLOGY',
  mentorName: 'Saranya Rambhilash',
  mentorHandle: 'Saranya_thecouture',
  mentorInstagramHandle: '@saranya_thecouture',
  role: 'Fashion Educator & Pattern Making Specialist',
  experience: '10+ Years of Experience',
  community: '140K+ Community',
  mission:
    'Empowering 1 Million women to master pattern making and garment construction with confidence.',
  website: 'https://svarakshiya.com',
  supportEmail: 'info@svarakshiya.com',
  instagramUrl: 'https://www.instagram.com/saranya_thecouture',
  youtubeUrl: 'https://www.youtube.com/@Saranya_thecouture',
} as const;

export const MASTERCLASS_URL = 'https://svarakshiya.com/3hours-kurtipatternmakingmastery';
export const CHALLENGE_ROUTE = '/21-day-kurti-mastery-challenge';
export const BLOUSE_MASTERCLASS_ROUTE = '/2-day-blouse-masterclass';

/**
 * Single top-level configuration constant for the live Student Learning Platform URL.
 *
 * Override anytime via VITE_PLATFORM_URL in .env when migrating to a custom domain
 * (e.g., https://learn.svarakshiya.com or https://svarakshiya-web.vercel.app).
 */
const DEFAULT_PLATFORM_URL = 'https://svarakshiya-web-preview.vercel.app';
const envPlatformUrl = import.meta.env.VITE_PLATFORM_URL?.trim();

export const PLATFORM_URL: string | null = (envPlatformUrl || DEFAULT_PLATFORM_URL).replace(
  /\/+$/,
  '',
);

export const platformRoutes = {
  login: PLATFORM_URL ? `${PLATFORM_URL}/login` : null,
  signup: PLATFORM_URL ? `${PLATFORM_URL}/signup` : null,
  courses: PLATFORM_URL ? `${PLATFORM_URL}/courses` : null,
  community: PLATFORM_URL ? `${PLATFORM_URL}/community` : null,
  support: PLATFORM_URL ? `${PLATFORM_URL}/support` : null,
} as const;
