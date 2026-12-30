import { useEffect, useState } from 'react';
import { X, Copy, Check, ShieldCheck } from 'lucide-react';
import { BRAND, PRICING_TIERS, type PricingTier } from '../../data/brand';

interface ProjectModalProps {
  isOpen: boolean;
  initialTierId: PricingTier['id'];
  onClose: () => void;
}

export function ProjectModal({ isOpen, initialTierId, onClose }: ProjectModalProps) {
  const [selectedId, setSelectedId] = useState<PricingTier['id']>(initialTierId);
  const [brandName, setBrandName] = useState('');
  const [domainChoice, setDomainChoice] = useState('.com');
  const [projectType, setProjectType] = useState('F-commerce / Brand');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedId(initialTierId);
  }, [initialTierId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tier = PRICING_TIERS.find((t) => t.id === selectedId) ?? PRICING_TIERS[1];

  const briefText = [
    `Hello ${BRAND.name}!`,
    `Package: ${tier.name} (${tier.priceRange})`,
    `Project Type: ${projectType}`,
    `Brand / Page Name: ${brandName || '[Your Brand Name]'}`,
    `Domain Preference: ${domainChoice} (client-owned)`,
    `Payment Flow: bKash / Nagad / COD`,
    `Terms Noted: 50% advance via bKash to start, 2 revisions included.`,
    notes ? `Details: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      onClick={onClose}
    >
      <div
        className="glass-card relative w-full max-w-lg rounded-3xl p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-300">
              Startup Launch Brief
            </p>
            <h2 id="inquiry-title" className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Start with {BRAND.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Select Package
            </label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value as PricingTier['id'])}
              className="w-full rounded-xl border border-white/10 bg-[#0b0f19]/90 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-cyan-400"
            >
              {PRICING_TIERS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.priceRange})
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-cyan-300/90">{tier.advanceEstimate}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Brand / Server Name
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Dhaka Drip / GlacierCraft"
                className="w-full rounded-xl border border-white/10 bg-[#0b0f19]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Domain Extension
              </label>
              <select
                value={domainChoice}
                onChange={(e) => setDomainChoice(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0b0f19]/90 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-cyan-400"
              >
                <option value=".com">.com</option>
                <option value=".shop">.shop</option>
                <option value=".fun">.fun</option>
                <option value="Already own domain">Already own domain</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Project Type
            </label>
            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b0f19]/90 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-cyan-400"
            >
              <option value="F-commerce / Brand">F-commerce / Brand Store</option>
              <option value="Gaming Community / Server">Gaming Community / Server</option>
              <option value="Small Business Website">Small Business Website</option>
              <option value="Interactive Promo / Launch">Interactive Promo / Launch</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Quick Notes (optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="3D showcase, Discord widget, product count, launch date..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#0b0f19]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400"
            />
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-3.5 py-2.5 text-xs text-slate-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
            <span>
              Client pays for domain. 50% advance via bKash starts development. 2 revisions
              included + full post-delivery support.
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22d3ee] px-5 py-3 text-sm font-semibold text-[#0b0f19] transition-all hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.4)] active:scale-[0.98]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Order Brief Copied — Paste in Chat / Discord!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Project Brief
              </>
            )}
          </button>

          <p className="text-center text-[11px] text-slate-500">
            Send this brief to us on Facebook, Discord, or WhatsApp to confirm your slot.
          </p>
        </div>
      </div>
    </div>
  );
}
