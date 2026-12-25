import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlouseMasterclassPage } from './components/BlouseMasterclassPage';
import { ChallengePage } from './components/ChallengePage';
import { FinalDecisionSection } from './components/FinalDecisionSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KurtiMasterclassPage } from './components/KurtiMasterclassPage';
import { LearningPlatformSection } from './components/LearningPlatformSection';
import { LegalPage } from './components/LegalPage';
import { MasterclassSection } from './components/MasterclassSection';
import { Navbar } from './components/Navbar';
import { PortalModal, type PortalModalIntent } from './components/PortalModal';
import { ProgramComparisonSection } from './components/ProgramComparisonSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { COMPLIANCE_ROUTES, type ComplianceRoute } from './config/legal';
import { BLOUSE_MASTERCLASS_ROUTE, CHALLENGE_ROUTE, MASTERCLASS_ROUTE } from './config/platform';
import { applyRouteSeo } from './config/seo';
import { trackPageView } from './lib/analytics';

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
  const isChallengeRoute = currentPath === CHALLENGE_ROUTE;
  const isBlouseRoute = currentPath === BLOUSE_MASTERCLASS_ROUTE;
  const isMasterclassRoute = currentPath === MASTERCLASS_ROUTE;

  useEffect(() => {
    const resolvedPath = isChallengeRoute
      ? CHALLENGE_ROUTE
      : isBlouseRoute
        ? BLOUSE_MASTERCLASS_ROUTE
        : isMasterclassRoute
          ? MASTERCLASS_ROUTE
          : activeComplianceRoute
            ? activeComplianceRoute
            : '/';
    const seo = applyRouteSeo(resolvedPath);
    trackPageView(currentPath, seo.title);
  }, [activeComplianceRoute, currentPath, isBlouseRoute, isChallengeRoute, isMasterclassRoute]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId) {
        window.setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, '');
    if (!hashId) return;
    const timer = window.setTimeout(() => {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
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
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <Navbar
        onNavigate={handleNavigate}
        onOpenPortalModal={setPortalModalIntent}
        currentPath={currentPath}
      />

      {isChallengeRoute ? (
        <ChallengePage onNavigate={handleNavigate} />
      ) : isBlouseRoute ? (
        <BlouseMasterclassPage onNavigate={handleNavigate} />
      ) : isMasterclassRoute ? (
        <KurtiMasterclassPage onNavigate={handleNavigate} />
      ) : activeComplianceRoute ? (
        <LegalPage
          route={activeComplianceRoute}
          onNavigate={handleNavigate}
          onOpenPortalModal={setPortalModalIntent}
        />
      ) : (
        <main className="flex-1">
          <HeroSection onNavigate={handleNavigate} />
          <ProgramComparisonSection onNavigate={handleNavigate} />
          <AboutSection onNavigate={handleNavigate} />
          <LearningPlatformSection onNavigate={handleNavigate} />
          <MasterclassSection />
          <TestimonialsSection />
          <FinalDecisionSection onNavigate={handleNavigate} />
        </main>
      )}

      <Footer onNavigate={handleNavigate} />

      <PortalModal intent={portalModalIntent} onClose={() => setPortalModalIntent(null)} />
    </div>
  );
}

export default App;
