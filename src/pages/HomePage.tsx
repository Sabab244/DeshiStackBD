import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ExternalLink,
  Zap,
  Shield,
  Sparkles,
  CheckCircle2,
  Globe,
  Smartphone,
  MessageSquare,
} from 'lucide-react';
import { HeroScene, type HeroPalette } from '../components/canvas/HeroScene';
import { BRAND, DIFFERENCES, INCLUDED_FEATURES } from '../data/brand';
import type { PricingTier } from '../data/brand';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HomePageProps {
  onGoPricing: () => void;
  onSelectTier: (tierId: PricingTier['id']) => void;
}

const CARD_ICONS = [Zap, Shield, Sparkles];

export function HomePage({ onGoPricing, onSelectTier }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const coordRef = useRef<HTMLSpanElement | null>(null);
  const [palette, setPalette] = useState<HeroPalette>('neon');

  const handlePointerCoords = (nx: string, ny: string) => {
    if (coordRef.current) {
      coordRef.current.textContent = `${nx}, ${ny}`;
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.hero-reveal-text', { y: 24, opacity: 0 });
        gsap.set('.hero-reveal-fade', { opacity: 0 });
        gsap.set('.masked-word', { y: '115%' });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.to('.hero-reveal-fade', { opacity: 1, duration: 0.9, delay: 0.1 })
          .to('.hero-reveal-text', { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, '-=0.65')
          .to('.masked-word', { y: '0%', duration: 0.95, stagger: 0.055 }, '-=0.75');

        gsap.fromTo(
          '.scroll-line',
          { yPercent: -100, opacity: 1 },
          {
            yPercent: 140,
            opacity: 0,
            duration: 2.1,
            repeat: -1,
            ease: 'power2.inOut',
          }
        );

        gsap.from('.scroll-card', {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#services',
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.showcase-panel', {
          y: 42,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#work',
            start: 'top 78%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative min-h-screen w-full">
      {/* Fixed 3D WebGL Background (positive z-0 layer) */}
      <HeroScene palette={palette} onPointerMove={handlePointerCoords} />

      {/* Technical Diagonal Grid & Film Grain Overlays */}
      <div
        aria-hidden="true"
        className="tech-grid-overlay fixed inset-0 z-10 pointer-events-none opacity-[0.045]"
      />
      <div
        aria-hidden="true"
        className="grain-overlay fixed inset-0 z-10 pointer-events-none opacity-[0.12] mix-blend-overlay"
      />

      {/* Foreground Content */}
      <div className="relative z-20">
        {/* HERO SECTION */}
        <section className="relative flex min-h-screen flex-col justify-center px-6 pb-28 pt-28 md:px-12 lg:px-20">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3 overflow-hidden">
                <span className="glass-pill hero-reveal-text inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-light text-cyan-200">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  Cloudflare Edge · Custom Code · Bangladesh
                </span>
              </div>

              <h1 className="mb-7 text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <span className="masked-word inline-block">Ultra-fast</span>
                </span>{' '}
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <span className="masked-word inline-block">websites,</span>
                </span>
                <br className="hidden sm:block" />
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <span className="masked-word inline-block">engineered</span>
                </span>{' '}
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <span className="masked-word inline-block">with</span>
                </span>
                <br className="hidden sm:block" />
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <span
                    className="masked-word inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(120deg, #f8fafc, #94a3b8)',
                    }}
                  >
                    custom
                  </span>
                </span>{' '}
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <span
                    className="masked-word inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(120deg, #22d3ee, #3b82f6)',
                    }}
                  >
                    precision.
                  </span>
                </span>
              </h1>

              <p className="hero-reveal-text mb-10 max-w-lg text-sm font-light leading-relaxed text-slate-300/90 md:text-base">
                {BRAND.name} builds lightweight, custom-coded websites with GSAP scroll animations,
                interactive 3D showcases, and Cloudflare edge hosting—so Bangladeshi F-commerce
                brands, small businesses, and gaming communities load instantly on mobile data.
              </p>

              <div className="hero-reveal-text flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onGoPricing}
                  className="group inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b0f19] shadow-[0_0_25px_rgba(34,211,238,0.22)] transition-all duration-300 hover:scale-[1.02] hover:bg-cyan-100 active:scale-[0.98]"
                >
                  View Launch Pricing
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href={BRAND.flagshipUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-light text-slate-200 transition-all duration-300 hover:scale-[1.02] hover:text-cyan-200 active:scale-[0.98]"
                >
                  Live Case Study
                  <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Hero Controls */}
          <div className="hero-reveal-fade absolute bottom-8 left-0 right-0 px-6 md:px-12 lg:px-20">
            <div className="mx-auto flex max-w-7xl items-end justify-between">
              <div className="flex flex-col gap-3">
                <div className="text-[11px] font-light uppercase tracking-[0.2em] text-slate-500">
                  Vector //{' '}
                  <span ref={coordRef} className="font-medium tracking-wider text-cyan-300/85">
                    0.0000, 0.0000
                  </span>
                </div>

                {/* Accessible Theme Toggle (Button instead of clickable div) */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={palette === 'frost'}
                  aria-label="Toggle 3D shader accent palette"
                  onClick={() => setPalette((p) => (p === 'neon' ? 'frost' : 'neon'))}
                  className="group flex items-center gap-3 text-left"
                >
                  <span
                    className={`text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      palette === 'neon' ? 'text-cyan-300' : 'text-slate-500'
                    }`}
                  >
                    Neon
                  </span>
                  <span className="relative flex h-5 w-10 items-center rounded-full border border-slate-700 bg-slate-900/90 p-0.5 transition-colors group-hover:border-cyan-400/60">
                    <span
                      className={`h-3.5 w-3.5 rounded-full shadow-[0_0_10px_#22d3ee] transition-transform duration-300 ${
                        palette === 'frost'
                          ? 'translate-x-5 bg-indigo-400 shadow-[0_0_10px_#818cf8]'
                          : 'translate-x-0 bg-[#22d3ee]'
                      }`}
                    />
                  </span>
                  <span
                    className={`text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      palette === 'frost' ? 'text-indigo-300' : 'text-slate-500'
                    }`}
                  >
                    Frost
                  </span>
                </button>
              </div>

              <a
                href="#services"
                className="flex flex-col items-center gap-3 text-slate-500 transition-colors hover:text-cyan-300"
              >
                <span
                  className="text-[11px] font-light uppercase tracking-[0.2em]"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  Descend
                </span>
                <span className="relative h-12 w-px overflow-hidden bg-slate-800">
                  <span className="scroll-line absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400 to-transparent" />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* WHY DESHISTACK BD SECTION */}
        <section id="services" className="px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-2xl">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
                Why Custom Code
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Skip slow WordPress templates. Ship edge-hosted speed.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {DIFFERENCES.map((item, idx) => {
                const Icon = CARD_ICONS[idx] ?? Sparkles;
                return (
                  <article
                    key={item.id}
                    className="scroll-card glass-card group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
                        {item.eyebrow}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-medium tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Included Capabilities Strip */}
            <div className="glass-card mt-10 rounded-3xl p-7 md:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-lg font-medium text-white">Everything built into our workflow</h3>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-cyan-300" /> .com / .shop / .fun
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-cyan-300" /> Mobile-First
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="h-3.5 w-3.5 text-cyan-300" /> Chat &amp; Discord
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {INCLUDED_FEATURES.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2.5 text-xs font-light text-slate-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FLAGSHIP PROOF OF WORK */}
        <section id="work" className="px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="showcase-panel glass-card overflow-hidden rounded-[2rem] p-8 md:p-12">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    Live Flagship Build
                  </div>
                  <h2 className="mb-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                    Glacier Craft
                  </h2>
                  <p className="mb-7 max-w-xl text-sm font-light leading-relaxed text-slate-300 md:text-base">
                    Our flagship live production website demonstrating GSAP scroll animations,
                    real-time 3D model integration, integrated live chat &amp; community support,
                    and blazing-fast Cloudflare edge hosting.
                  </p>
                  <div className="mb-8 flex flex-wrap gap-2.5">
                    {['GSAP ScrollTrigger', '3D Model Showcase', 'Live Support', 'Edge Hosting'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-light text-slate-300"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={BRAND.flagshipUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#22d3ee] px-6 py-3 text-sm font-semibold text-[#0b0f19] transition-all hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.45)]"
                    >
                      Visit {BRAND.flagshipLabel}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectTier('custom')}
                      className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-light text-slate-200 transition-colors hover:text-cyan-200"
                    >
                      Build Something Like This
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#061224] via-[#0b0f19] to-[#021d2e] p-6">
                    <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan-400/25 blur-3xl" />
                    <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-blue-600/25 blur-3xl" />
                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-slate-400">
                        <span>{BRAND.flagshipLabel}</span>
                        <span className="inline-flex items-center gap-1.5 text-cyan-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                          Live
                        </span>
                      </div>
                      <div>
                        <p className="text-xs font-light uppercase tracking-[0.18em] text-cyan-300/80">
                          Gaming · 3D · Edge Hosted
                        </p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
                          Custom Code. Zero Template Bloat.
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
                        <div>
                          <div className="text-sm font-semibold text-white">GSAP</div>
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">
                            Scroll FX
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-cyan-300">3D</div>
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">
                            WebGL
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">CF</div>
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">
                            Edge CDN
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-6 pb-24 pt-6 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="glass-card flex flex-col items-start justify-between gap-6 rounded-3xl border-cyan-400/25 p-8 md:flex-row md:items-center md:p-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
                  Startup Launch Offer
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Custom websites starting from ৳1,999.
                </h2>
                <p className="mt-2 text-sm font-light text-slate-400">
                  Explore our interactive network topology pricing page and lock in your slot with
                  50% bKash advance.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoPricing}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b0f19] transition-all hover:bg-cyan-100"
              >
                Open Pricing
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
