import { useEffect, useState } from 'react';
import { Navbar, type PageRoute } from './components/ui/Navbar';
import { ProjectModal } from './components/ui/ProjectModal';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { BRAND, type PricingTier } from './data/brand';

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#pricing' ? 'pricing' : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(readInitialRoute);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTierId, setInquiryTierId] = useState<PricingTier['id']>('promo');

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#pricing') {
        setActivePage('pricing');
      } else if (window.location.hash === '#home' || window.location.hash === '') {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    if (page === 'pricing') {
      window.history.replaceState(null, '', '#pricing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenInquiry = (tierId: PricingTier['id'] = 'promo') => {
    setInquiryTierId(tierId);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenInquiry={() => handleOpenInquiry('promo')}
      />

      <main>
        {activePage === 'home' ? (
          <HomePage
            onGoPricing={() => handleNavigate('pricing')}
            onSelectTier={handleOpenInquiry}
          />
        ) : (
          <PricingPage onSelectTier={handleOpenInquiry} />
        )}
      </main>

      <footer className="relative z-20 border-t border-white/[0.06] bg-[#0b0f19]/75 px-6 py-8 backdrop-blur-md md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
            <span className="text-slate-300">{BRAND.name}</span>
            <span>· Custom Web &amp; 3D Studio, {BRAND.location}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={BRAND.flagshipUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              {BRAND.flagshipLabel}
            </a>
            <button
              type="button"
              onClick={() => handleNavigate(activePage === 'home' ? 'pricing' : 'home')}
              className="transition-colors hover:text-cyan-300"
            >
              {activePage === 'home' ? 'Pricing (BDT)' : 'Back to Home'}
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        isOpen={inquiryOpen}
        initialTierId={inquiryTierId}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
