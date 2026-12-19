import { useEffect, useState } from 'react';
import { LogIn, Menu, UserPlus, X } from 'lucide-react';
import { BRAND, CHALLENGE_ROUTE, platformRoutes } from '../config/platform';

interface NavbarProps {
  onNavigate: (path: string, sectionId?: string) => void;
  onOpenPortalModal: (intent: 'login' | 'signup') => void;
  currentPath: string;
}

const SECTION_ITEMS = [
  { id: 'platform', label: 'Platform' },
  { id: 'masterclass', label: 'Masterclass' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Testimonials' },
] as const;

export function Navbar({ onNavigate, onOpenPortalModal, currentPath }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const isHome = currentPath === '/';
  const isChallengePage = currentPath === CHALLENGE_ROUTE;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      if (!isHome) {
        setActiveSection('');
        return;
      }

      const probeY = window.scrollY + 180;
      let current = '';
      for (const item of SECTION_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('/', sectionId);
  };

  const handleChallengeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(CHALLENGE_ROUTE);
  };

  const renderAuthActions = (isMobile = false) => {
    const wrapperClass = isMobile
      ? 'flex flex-col gap-2.5 pt-3 border-t border-gold/30'
      : 'flex items-center gap-2';
    const baseBtn =
      'inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap font-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy';

    return (
      <div className={wrapperClass}>
        {platformRoutes.login ? (
          <a
            href={platformRoutes.login}
            className={`${baseBtn} border border-burgundy text-burgundy hover:-translate-y-px hover:bg-cream-muted`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            Login
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPortalModal('login');
            }}
            className={`${baseBtn} border border-burgundy text-burgundy hover:-translate-y-px hover:bg-cream-muted`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            Login
          </button>
        )}

        {platformRoutes.signup ? (
          <a
            href={platformRoutes.signup}
            className={`${baseBtn} bg-burgundy text-cream shadow-sm hover:-translate-y-px hover:bg-burgundy-hover`}
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Up
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPortalModal('signup');
            }}
            className={`${baseBtn} bg-burgundy text-cream shadow-sm hover:-translate-y-px hover:bg-burgundy-hover`}
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Up
          </button>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40">
      <div
        className={`border-b backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'border-gold/55 bg-cream/98 shadow-[0_8px_28px_-14px_rgba(77,17,42,0.22)]'
            : 'border-gold/30 bg-cream/95'
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="group flex shrink-0 cursor-pointer items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:gap-3"
            aria-label={`${BRAND.name} home`}
          >
            <div className="h-[52px] w-[78px] shrink-0 overflow-hidden rounded-xl border border-gold/55 bg-burgundy shadow-xs transition-transform duration-200 group-hover:scale-[1.03] sm:h-[56px] sm:w-[84px]">
              <img
                src="/images/full_logo.webp"
                alt={BRAND.shortName}
                width={480}
                height={316}
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <span className="font-heading text-[10.5px] leading-tight font-bold tracking-[0.08em] text-burgundy uppercase sm:whitespace-nowrap sm:text-[15px]">
              {BRAND.subtitle}
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden items-center gap-4 xl:flex">
            <nav className="flex items-center gap-3 xl:gap-4" aria-label="Main navigation">
              <a
                href={CHALLENGE_ROUTE}
                onClick={handleChallengeClick}
                className={`relative inline-flex items-center whitespace-nowrap rounded-full border px-3 py-1.5 font-heading text-[12px] font-bold transition-all duration-200 ${
                  isChallengePage
                    ? 'border-gold bg-burgundy text-gold shadow-xs'
                    : 'border-gold/65 bg-cream-muted/80 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-gold'
                }`}
              >
                21 Day Kurti Mastery Challenge
              </a>

              {SECTION_ITEMS.map((item) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSectionClick(item.id)}
                    className={`relative cursor-pointer whitespace-nowrap py-1 font-heading text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy xl:text-[13px] ${
                      isActive ? 'text-burgundy' : 'text-ink hover:text-burgundy'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gold transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
            {renderAuthActions(false)}
          </div>

          {/* Mobile / Tablet menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gold/50 bg-white text-burgundy transition-colors hover:border-burgundy xl:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile / Tablet menu panel */}
        {mobileOpen && (
          <div className="stage-fade border-t border-gold/30 bg-cream px-5 py-4 shadow-md xl:hidden">
            <nav className="flex flex-col gap-3 pb-3" aria-label="Mobile navigation">
              <a
                href={CHALLENGE_ROUTE}
                onClick={handleChallengeClick}
                className={`rounded-xl border px-3.5 py-2.5 font-heading text-sm font-bold ${
                  isChallengePage
                    ? 'border-gold bg-burgundy text-gold'
                    : 'border-gold/65 bg-cream-muted text-burgundy'
                }`}
              >
                21 Day Kurti Mastery Challenge
              </a>
              {SECTION_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`cursor-pointer py-1 text-left font-heading text-sm font-semibold ${
                    isHome && activeSection === item.id
                      ? 'text-burgundy'
                      : 'text-ink hover:text-burgundy'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            {renderAuthActions(true)}
          </div>
        )}
      </div>
    </header>
  );
}
