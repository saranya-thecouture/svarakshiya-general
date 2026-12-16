import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalPage } from './components/LegalPage';
import { Navbar } from './components/Navbar';
import { PortalModal, type PortalModalIntent } from './components/PortalModal';
import { SpotlightSection } from './components/SpotlightSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { COMPLIANCE_ROUTES, type ComplianceRoute } from './config/legal';
import { BRAND } from './config/platform';
import { trackPageView } from './lib/analytics';

const ROUTE_TITLES: Record<ComplianceRoute | '/', string> = {
  '/': `${BRAND.name} — Pattern Making & Garment Construction`,
  '/pricing': `Pricing — ${BRAND.name}`,
  '/privacy-policy': `Privacy Policy — ${BRAND.name}`,
  '/terms': `Terms & Conditions — ${BRAND.name}`,
  '/cancellation-refund-policy': `Cancellation & Refund Policy — ${BRAND.name}`,
  '/contact-us': `Contact Us — ${BRAND.name}`,
  '/about-us': `About Us — ${BRAND.name}`,
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function isComplianceRoute(path: string): path is ComplianceRoute {
  return (COMPLIANCE_ROUTES as readonly string[]).includes(path);
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );
  const [portalModalIntent, setPortalModalIntent] = useState<PortalModalIntent>(null);

  const activeComplianceRoute = isComplianceRoute(currentPath) ? currentPath : null;

  useEffect(() => {
    const title = activeComplianceRoute ? ROUTE_TITLES[activeComplianceRoute] : ROUTE_TITLES['/'];
    document.title = title;
    trackPageView(currentPath, title);
  }, [activeComplianceRoute, currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((path: string, sectionId?: string) => {
    const targetPath = normalizePath(path);
    const nextUrl = sectionId ? `${targetPath}#${sectionId}` : targetPath;
    const currentNormalized = normalizePath(window.location.pathname);

    if (currentNormalized !== targetPath) {
      window.history.pushState({}, '', nextUrl);
      setCurrentPath(targetPath);
    } else if (sectionId) {
      window.history.replaceState({}, '', nextUrl);
    }

    if (sectionId) {
      window.setTimeout(
        () => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
        currentNormalized !== targetPath ? 60 : 0,
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-body">
      <Navbar onNavigate={handleNavigate} onOpenPortalModal={setPortalModalIntent} />

      {activeComplianceRoute ? (
        <LegalPage
          route={activeComplianceRoute}
          onNavigate={handleNavigate}
          onOpenPortalModal={setPortalModalIntent}
        />
      ) : (
        <main className="flex-1">
          <HeroSection onNavigate={handleNavigate} />
          <AboutSection />
          <SpotlightSection onOpenPortalModal={setPortalModalIntent} />
          <TestimonialsSection />
        </main>
      )}

      <Footer onNavigate={handleNavigate} />

      <PortalModal intent={portalModalIntent} onClose={() => setPortalModalIntent(null)} />
    </div>
  );
}

export default App;
