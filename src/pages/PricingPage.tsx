import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { TopologyScene } from '../components/canvas/TopologyScene';
import {
  BRAND,
  PRICING_TERMS,
  PRICING_TIERS,
  TOPOLOGY_BADGES,
  type PricingTier,
} from '../data/brand';

gsap.registerPlugin(useGSAP);

interface PricingPageProps {
  onSelectTier: (tierId: PricingTier['id']) => void;
}

export function PricingPage({ onSelectTier }: PricingPageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeTierId, setActiveTierId] = useState<PricingTier['id']>('promo');

  const activeTier = PRICING_TIERS.find((t) => t.id === activeTierId) ?? PRICING_TIERS[1];

  // Frame-synced floating badges driven by the same Three.js Clock (no CSS transition fight!)
  const updateBadges = (elapsed: number) => {
    badgeRefs.current.forEach((el, idx) => {
      if (!el) return;
      const offset = TOPOLOGY_BADGES[idx]?.offset ?? 0;
      const y = Math.sin(elapsed * 1.15 + offset) * 10;
      const rot = Math.cos(elapsed * 0.8 + offset) * 1.3;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pricing-hero-item', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
        });

        gsap.from('.pricing-card', {
          y: 34,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.18,
          ease: 'power3.out',
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative min-h-screen w-full overflow-x-clip">
      {/* Interactive Fibonacci Network Globe reacting to hovered/selected pricing tier */}
      <TopologyScene
        activeState={{
          colorHex: activeTier.globeColorHex,
          speed: activeTier.globeSpeed,
          intensity: activeTier.globeIntensity,
        }}
        onBadgeFrame={updateBadges}
      />

      {/* Subtle Obsidian Gradient Wash for crisp card legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 72% 34%, transparent 0%, rgba(11,15,25,0.42) 55%, rgba(11,15,25,0.88) 100%)',
        }}
      />

      <div className="relative z-20 px-6 pb-24 pt-28 md:px-12 lg:px-20">
        {/* TOPOLOGY HERO BAND */}
        <section className="relative mx-auto flex min-h-[54vh] max-w-7xl items-center pb-16 pt-6">
          <div className="max-w-xl">
            <div className="pricing-hero-item mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Startup Launch Offer · BDT
            </div>

            <h1 className="pricing-hero-item text-4xl font-semibold leading-[1.03] tracking-tight text-white sm:text-5xl md:text-6xl">
              Scale smart.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(120deg, #22d3ee, #3b82f6)' }}
              >
                Transparent pricing.
              </span>
            </h1>

            <p className="pricing-hero-item mt-6 max-w-md text-sm font-light leading-relaxed text-slate-300 md:text-base">
              Hover any package below to watch the live network topology respond. Built for
              Bangladeshi F-commerce brands, small businesses, and gaming communities—no hidden
              plugin fees.
            </p>

            <div className="pricing-hero-item mt-6 inline-flex items-center gap-2 text-xs text-cyan-300/90">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
              Active focus: <span className="font-medium text-white">{activeTier.name}</span>
            </div>
          </div>

          {/* Floating Value Pills positioned strictly in the hero band (desktop) */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {TOPOLOGY_BADGES.map((badge, idx) => (
              <div
                key={badge.label}
                ref={(el) => {
                  badgeRefs.current[idx] = el;
                }}
                style={{ top: badge.top, left: badge.left }}
                className="absolute will-change-transform"
              >
                <div className="glass-pill rounded-full px-4 py-1.5 text-xs font-light text-slate-200">
                  {badge.label}
                </div>
                {badge.pulse && (
                  <span className="absolute -bottom-2.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#22d3ee]">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#22d3ee] opacity-75" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PRICING CARDS GRID */}
        <section className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const isActive = tier.id === activeTierId;
              return (
                <article
                  key={tier.id}
                  onMouseEnter={() => setActiveTierId(tier.id)}
                  onFocus={() => setActiveTierId(tier.id)}
                  className={`pricing-card glass-card flex flex-col rounded-3xl p-7 transition-all duration-300 md:p-8 ${
                    isActive ? 'glass-card-active -translate-y-1' : 'hover:-translate-y-1'
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                      {tier.bestFor}
                    </span>
                    {tier.popular && (
                      <span className="rounded-full bg-[#22d3ee]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-cyan-300 ring-1 ring-cyan-400/40">
                        Popular
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl font-semibold tracking-tight text-white">{tier.name}</h2>
                  <p className="mt-2 min-h-[40px] text-sm font-light leading-relaxed text-slate-400">
                    {tier.tagline}
                  </p>

                  <div className="my-6 border-y border-white/[0.08] py-5">
                    <div className="text-3xl font-semibold tracking-tight text-white">
                      {tier.priceRange}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-cyan-300">
                      {tier.advanceEstimate}
                    </div>
                  </div>

                  <ul className="mb-8 flex-1 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm font-light text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTierId(tier.id);
                      onSelectTier(tier.id);
                    }}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                      tier.popular || isActive
                        ? 'bg-[#22d3ee] text-[#0b0f19] hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.45)]'
                        : 'border border-white/15 bg-white/[0.06] text-white hover:border-cyan-400/50 hover:bg-cyan-400/10'
                    }`}
                  >
                    Choose {tier.name.split(' ')[0]}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              );
            })}
          </div>

          {/* CLEAR LAUNCH TERMS */}
          <div className="glass-card mt-8 rounded-3xl p-6 md:p-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              <ShieldCheck className="h-4 w-4" />
              Startup Launch Terms
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRICING_TERMS.map((term) => (
                <div key={term} className="flex items-center gap-2 text-xs font-light text-slate-300">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{term}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs font-light text-slate-500">
              Proof of work:{' '}
              <a
                href={BRAND.flagshipUrl}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
              >
                {BRAND.flagshipLabel}
              </a>{' '}
              — live GSAP scroll animations, 3D showcase, live support &amp; Cloudflare edge speed.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
