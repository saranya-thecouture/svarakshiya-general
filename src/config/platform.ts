export const BRAND = {
  name: 'Svarakshiya Institute of Fashion Technology',
  shortName: 'Svarakshiya',
  subtitle: 'INSTITUTE OF FASHION TECHNOLOGY',
  mentorName: 'Saranya Rambhilash',
  mentorHandle: 'Saranya_thecouture',
  mentorInstagramHandle: '@saranya_thecouture',
  role: 'Fashion Educator & Pattern Making Specialist',
  experience: '10+ Years of Experience',
  community: '100K+ Community',
  mission:
    'Empowering 1 Million women to master pattern making and garment construction with confidence.',
  website: 'https://svarakshiya.com',
  supportEmail: 'info@svarakshiya.com',
  instagramUrl: 'https://www.instagram.com/saranya_thecouture',
  youtubeUrl: 'https://www.youtube.com/@Saranya_thecouture',
} as const;

export const MASTERCLASS_URL = 'https://svarakshiya.com/3hours-kurtipatternmakingmastery';

/**
 * Single top-level configuration constant for the Student Learning Platform URL.
 *
 * Leave as `null` (or keep VITE_PLATFORM_URL empty in .env) while the portal subdomain
 * is being finalized. In `null` mode, Login, Sign Up, and the Learning Platform Spotlight
 * card display a clean "Launching Soon" state/modal instead of a broken link.
 *
 * To activate live routing later, either:
 *   1. Set VITE_PLATFORM_URL=https://svarakshiya-web.vercel.app (or your custom domain) in .env, OR
 *   2. Replace `null` below with your finalized URL string (without a trailing slash).
 */
const envPlatformUrl = import.meta.env.VITE_PLATFORM_URL?.trim();

export const PLATFORM_URL: string | null = envPlatformUrl
  ? envPlatformUrl.replace(/\/+$/, '')
  : null;

export const platformRoutes = {
  login: PLATFORM_URL ? `${PLATFORM_URL}/login` : null,
  signup: PLATFORM_URL ? `${PLATFORM_URL}/signup` : null,
  courses: PLATFORM_URL ? `${PLATFORM_URL}/courses` : null,
} as const;
