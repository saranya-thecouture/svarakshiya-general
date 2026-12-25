import { useEffect, useRef, useState } from 'react';
import { LogIn, Menu, X } from 'lucide-react';
import {
  BLOUSE_MASTERCLASS_ROUTE,
  BRAND,
  CHALLENGE_ROUTE,
  MASTERCLASS_ROUTE,
  platformRoutes,
} from '../config/platform';

interface NavbarProps {
  onNavigate: (path: string, sectionId?: string) => void;
  onOpenPortalModal: (intent: 'login' | 'signup') => void;
  currentPath: string;
}

const HOME_SCROLL_ITEMS = [{ id: 'about', label: 'Meet Saranya' }] as const;

export function Navbar({ onNavigate, onOpenPortalModal, currentPath }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const isHome = currentPath === '/';
  const isChallengePage = currentPath === CHALLENGE_ROUTE;
  const isBlousePage = currentPath === BLOUSE_MASTERCLASS_ROUTE;
  const isMasterclassPage = currentPath === MASTERCLASS_ROUTE;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      if (!isHome) {
        setActiveSection('');
        return;
      }

      const probeY = window.scrollY + 180;
      let current = '';
      for (const item of HOME_SCROLL_ITEMS) {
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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleHomeAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate('/', sectionId);
  };

  const handleChallengeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(CHALLENGE_ROUTE);
  };

  const handleBlouseClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(BLOUSE_MASTERCLASS_ROUTE);
  };

  const handleMasterclassClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(MASTERCLASS_ROUTE);
  };

  const renderStudentLogin = (isMobile = false) => {
    const classes = isMobile
      ? 'inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-burgundy px-4 py-2.5 font-heading text-sm font-semibold text-cream transition-colors hover:bg-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy'
      : 'inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-burgundy bg-transparent px-4 py-2 font-heading text-[12.5px] font-semibold text-burgundy transition-colors hover:bg-burgundy hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy';

    if (platformRoutes.login) {
      return (
        <a href={platformRoutes.login} className={classes}>
          <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Student login
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          setMobileOpen(false);
          onOpenPortalModal('login');
        }}
        className={`${classes} cursor-pointer`}
      >
        <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Student login
      </button>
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
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              setMobileOpen(false);
              onNavigate('/');
            }}
            className="group flex min-w-0 flex-1 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:gap-3 xl:flex-none xl:shrink-0"
            aria-label={`${BRAND.name} home`}
          >
            <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-gold/55 bg-burgundy px-3 py-1.5 shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
              <img
                src="/images/brand-logo.png"
                alt={BRAND.shortName}
                decoding="async"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </span>
            <span aria-hidden="true" className="hidden h-9 w-px shrink-0 bg-gold/55 sm:block" />
            <div className="hidden min-w-0 leading-[1.2] sm:block">
              <div className="truncate font-heading text-[11px] font-bold tracking-[0.08em] text-burgundy uppercase sm:text-[11.5px]">
                Institute of
              </div>
              <div className="truncate font-heading text-[11px] font-bold tracking-[0.08em] text-burgundy uppercase sm:text-[11.5px]">
                Fashion Technology
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-3.5 xl:flex 2xl:gap-5"
            aria-label="Main navigation"
          >
            <a
              href={CHALLENGE_ROUTE}
              onClick={handleChallengeClick}
              aria-current={isChallengePage ? 'page' : undefined}
              className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border px-3 py-2 font-heading text-[12px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                isChallengePage
                  ? 'border-gold bg-burgundy text-cream'
                  : 'border-gold/75 bg-cream-muted/80 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-cream'
              }`}
            >
              21-Day Challenge
            </a>

            <a
              href={BLOUSE_MASTERCLASS_ROUTE}
              onClick={handleBlouseClick}
              aria-current={isBlousePage ? 'page' : undefined}
              className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border px-3 py-2 font-heading text-[12px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                isBlousePage
                  ? 'border-gold bg-burgundy text-cream'
                  : 'border-gold/75 bg-cream-muted/80 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-cream'
              }`}
            >
              2-Day Blouse
            </a>

            <a
              href={MASTERCLASS_ROUTE}
              onClick={handleMasterclassClick}
              aria-current={isMasterclassPage ? 'page' : undefined}
              className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border px-3 py-2 font-heading text-[12px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                isMasterclassPage
                  ? 'border-gold bg-burgundy text-cream'
                  : 'border-gold/75 bg-cream-muted/80 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-cream'
              }`}
            >
              3-Hour Masterclass
            </a>

            {HOME_SCROLL_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(event) => handleHomeAnchorClick(event, item.id)}
                  className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap py-1 font-heading text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy ${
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
                </a>
              );
            })}

            {renderStudentLogin(false)}
          </nav>

          {/* Mobile / Tablet menu toggle */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gold/50 bg-white text-burgundy transition-colors hover:border-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy xl:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Compact Mobile / Tablet Navigation: programs first */}
        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="stage-fade border-t border-gold/30 bg-cream px-5 py-4 shadow-md xl:hidden"
          >
            <nav className="flex flex-col gap-2 pb-3" aria-label="Mobile navigation">
              <a
                href={CHALLENGE_ROUTE}
                onClick={handleChallengeClick}
                aria-current={isChallengePage ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2.5 font-heading text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                  isChallengePage
                    ? 'border-gold bg-burgundy text-cream'
                    : 'border-gold/70 bg-cream-muted text-burgundy'
                }`}
              >
                21-Day Challenge
              </a>
              <a
                href={BLOUSE_MASTERCLASS_ROUTE}
                onClick={handleBlouseClick}
                aria-current={isBlousePage ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2.5 font-heading text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                  isBlousePage
                    ? 'border-gold bg-burgundy text-cream'
                    : 'border-gold/70 bg-cream-muted text-burgundy'
                }`}
              >
                2-Day Blouse Masterclass
              </a>
              <a
                href={MASTERCLASS_ROUTE}
                onClick={handleMasterclassClick}
                aria-current={isMasterclassPage ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2.5 font-heading text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                  isMasterclassPage
                    ? 'border-gold bg-burgundy text-cream'
                    : 'border-gold/70 bg-cream-muted text-burgundy'
                }`}
              >
                3-Hour Masterclass
              </a>
              <a
                href="/#about"
                onClick={(event) => handleHomeAnchorClick(event, 'about')}
                className="inline-flex min-h-[44px] items-center px-3.5 py-2 font-heading text-sm font-semibold text-ink hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
              >
                Meet Saranya
              </a>
            </nav>
            <div className="border-t border-gold/30 pt-3">{renderStudentLogin(true)}</div>
          </div>
        )}
      </div>
    </header>
  );
}
