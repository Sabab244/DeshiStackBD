import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../data/brand';

export type PageRoute = 'home' | 'pricing';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: () => void;
}

export function Navbar({ activePage, onNavigate, onOpenInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.07] bg-[#0b0f19]/65 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="flex items-center gap-3 text-sm font-medium tracking-wide text-slate-100 transition-colors hover:text-white"
        >
          <span className="neon-dot h-2 w-2 rounded-full bg-[#22d3ee]" />
          <span>{BRAND.name}</span>
          <span className="hidden rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-cyan-300 sm:inline-block">
            BD
          </span>
        </button>

        <div className="hidden items-center gap-8 text-sm font-light text-slate-400 md:flex">
          <button
            type="button"
            onClick={() => handleLink('home')}
            className={`transition-colors hover:text-cyan-300 ${
              activePage === 'home' ? 'text-white' : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'services')}
            className="transition-colors hover:text-cyan-300"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'work')}
            className="transition-colors hover:text-cyan-300"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => handleLink('pricing')}
            className={`transition-colors hover:text-cyan-300 ${
              activePage === 'pricing' ? 'text-cyan-300 font-normal' : ''
            }`}
          >
            Pricing
          </button>
        </div>

        <div className="hidden md:flex">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#22d3ee] px-4 py-2 text-xs font-semibold text-[#0b0f19] transition-all hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.45)] active:scale-[0.98]"
          >
            Start Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="rounded-lg border border-white/10 p-2 text-slate-300 transition-colors hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#0b0f19]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4 text-sm text-slate-300">
            <button
              type="button"
              onClick={() => handleLink('home')}
              className="text-left transition-colors hover:text-cyan-300"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', 'services')}
              className="text-left transition-colors hover:text-cyan-300"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', 'work')}
              className="text-left transition-colors hover:text-cyan-300"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => handleLink('pricing')}
              className="text-left transition-colors hover:text-cyan-300"
            >
              Pricing (BDT)
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#22d3ee] px-5 py-2.5 text-xs font-semibold text-[#0b0f19]"
            >
              Start Project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
