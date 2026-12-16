import { useState } from 'react';
import { LogIn, Menu, UserPlus, X } from 'lucide-react';
import { BRAND, platformRoutes } from '../config/platform';

interface NavbarProps {
  onNavigate: (path: string, sectionId?: string) => void;
  onOpenPortalModal: (intent: 'login' | 'signup') => void;
}

export function Navbar({ onNavigate, onOpenPortalModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('/', sectionId);
  };

  const renderAuthActions = (isMobile = false) => {
    const wrapperClass = isMobile
      ? 'flex flex-col gap-2.5 pt-3 border-t border-stone-border'
      : 'flex items-center gap-2.5';
    const baseBtn =
      'inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap font-heading';

    return (
      <div className={wrapperClass}>
        {platformRoutes.login ? (
          <a
            href={platformRoutes.login}
            className={`${baseBtn} border border-burgundy text-burgundy hover:bg-blush-bg/60`}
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
            className={`${baseBtn} border border-burgundy text-burgundy hover:bg-blush-bg/60`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            Login
          </button>
        )}

        {platformRoutes.signup ? (
          <a
            href={platformRoutes.signup}
            className={`${baseBtn} bg-burgundy text-white shadow-sm hover:bg-burgundy-hover`}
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
            className={`${baseBtn} bg-burgundy text-white shadow-sm hover:bg-burgundy-hover`}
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
      {/* Top Burgundy Focal Accent Stripe per DESIGN_RULEBOOK.md Section 4.1 */}
      <div className="h-[6px] w-full bg-burgundy" aria-hidden="true" />

      <div className="border-b border-stone-border bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex min-w-0 cursor-pointer items-center gap-2.5 text-left"
            aria-label={`${BRAND.name} home`}
          >
            <img
              src="/favicon-32x32.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-lg border border-stone-border bg-white object-contain p-0.5"
            />
            <div className="min-w-0 leading-none">
              <div className="truncate font-heading text-[17px] font-bold tracking-tight text-charcoal">
                {BRAND.shortName}
              </div>
              <div className="mt-1 truncate text-[9px] font-semibold tracking-[0.11em] text-berry uppercase">
                {BRAND.subtitle}
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden items-center gap-7 md:flex">
            <nav className="flex items-center gap-6" aria-label="Main navigation">
              <button
                type="button"
                onClick={() => handleSectionClick('about')}
                className="cursor-pointer font-heading text-[13px] font-semibold text-body transition-colors hover:text-burgundy"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleSectionClick('programs')}
                className="cursor-pointer font-heading text-[13px] font-semibold text-body transition-colors hover:text-burgundy"
              >
                Programs
              </button>
              <button
                type="button"
                onClick={() => handleSectionClick('testimonials')}
                className="cursor-pointer font-heading text-[13px] font-semibold text-body transition-colors hover:text-burgundy"
              >
                Testimonials
              </button>
            </nav>
            {renderAuthActions(false)}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-stone-border bg-white text-charcoal md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="border-t border-stone-border bg-cream px-5 py-4 shadow-md md:hidden">
            <nav className="flex flex-col gap-3 pb-3" aria-label="Mobile navigation">
              <button
                type="button"
                onClick={() => handleSectionClick('about')}
                className="cursor-pointer py-1 text-left font-heading text-sm font-semibold text-body hover:text-burgundy"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleSectionClick('programs')}
                className="cursor-pointer py-1 text-left font-heading text-sm font-semibold text-body hover:text-burgundy"
              >
                Programs
              </button>
              <button
                type="button"
                onClick={() => handleSectionClick('testimonials')}
                className="cursor-pointer py-1 text-left font-heading text-sm font-semibold text-body hover:text-burgundy"
              >
                Testimonials
              </button>
            </nav>
            {renderAuthActions(true)}
          </div>
        )}
      </div>
    </header>
  );
}
