import React, { useState } from 'react';
import { Check, Zap, Sparkles, ArrowRight, Clock, Star, Gift } from 'lucide-react';
import { PRICING_PLANS } from '../data/marzoftData';
import { TierType } from '../types';
import { playFuturisticChime } from '../utils/audio';

interface PricingProps {
  onSelectTier: (tier: TierType) => void;
}

export const PricingTiers: React.FC<PricingProps> = ({ onSelectTier }) => {
  const [activeCelebration, setActiveCelebration] = useState<'wedding' | 'birthday'>('wedding');

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[11px] font-mono text-[#CCFF00] uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            // TRANSPARENT INVESTMENT MATRIX
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            Predictable Packages. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#00F0FF] to-[#8B5CF6]">
              Uncompromising Quality.
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            Every package includes lightning-fast edge hosting, custom domain configuration, and direct WhatsApp routing.
          </p>
        </div>

        {/* Core 3 Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`p-8 rounded-3xl bg-[#0b0b14] border flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-2 ${
                plan.id === 'pro'
                  ? 'border-[#CCFF00] shadow-[0_0_40px_rgba(204,255,0,0.15)] bg-[#0d0d18]'
                  : 'border-white/10 hover:border-white/30'
              }`}
            >
              {/* Popular Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-[#CCFF00] text-black font-black text-[10px] font-mono tracking-widest uppercase shadow-lg">
                  // {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-gray-400 tracking-wider">
                    {plan.category}
                  </span>
                  <span className="text-xs font-mono font-bold" style={{ color: plan.accentColor }}>
                    {plan.level}
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-['Syne',sans-serif] text-white">
                  {plan.name}
                </h3>

                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono my-3 bg-white/5 py-1.5 px-3 rounded-lg border border-white/5 w-fit">
                  <Clock className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>Turnaround: {plan.turnaround}</span>
                </div>

                <p className="text-xs text-gray-300 font-sans leading-relaxed min-h-[48px] my-4">
                  {plan.description}
                </p>

                <div className="text-[11px] font-mono text-[#00F0FF] mb-4 pb-2 border-b border-white/5">
                  <strong>Recommended for:</strong> {plan.recommendedFor}
                </div>

                {/* Features List */}
                <ul className="space-y-3 pt-2">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans">
                      <Check className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-6 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    playFuturisticChime('click');
                    onSelectTier(plan.id);
                  }}
                  className={`w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                    plan.id === 'pro'
                      ? 'bg-[#CCFF00] text-black hover:bg-white shadow-[0_0_20px_rgba(204,255,0,0.4)]'
                      : 'bg-white/10 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  <span>Select {plan.name.replace('MARZOFT ', '')} &rarr;</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Specialized Celebration Micro-Experiences Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#120f18] via-[#090912] to-[#0a1218] border border-white/10 relative overflow-hidden">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 justify-between">
            
            <div className="space-y-4 max-w-lg text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">
                <Gift className="w-3.5 h-3.5" />
                // SPECIALIZED MICRO-EXPERIENCES
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold font-['Syne',sans-serif] text-white">
                Royal Wedding & Celestial Birthday Suites
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                Replace cheap paper cards with interactive digital invitation portals. Live countdown timers, personalized guest RSVP routing directly to WhatsApp, gold/neon particle backdrops, and interactive photo registries.
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playFuturisticChime('toggle');
                    setActiveCelebration('wedding');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                    activeCelebration === 'wedding'
                      ? 'bg-[#D4AF37] text-black font-bold'
                      : 'bg-white/5 text-gray-400 border border-white/5'
                  }`}
                >
                  Royal Wedding Suite
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playFuturisticChime('toggle');
                    setActiveCelebration('birthday');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                    activeCelebration === 'birthday'
                      ? 'bg-[#00F0FF] text-black font-bold'
                      : 'bg-white/5 text-gray-400 border border-white/5'
                  }`}
                >
                  Celestial Birthday Stream
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#07070d] border border-white/10 w-full md:w-auto text-center space-y-4 shrink-0 shadow-2xl">
              <div className="text-xs font-mono text-gray-400 uppercase">
                {activeCelebration === 'wedding' ? '💍 Luxury Wedding Portal' : '🎂 Cosmic Birthday Stream'}
              </div>
              <div className="text-2xl font-black font-['Syne',sans-serif] text-white">
                {activeCelebration === 'wedding' ? 'ROYAL SUITE' : 'CELESTIAL SUITE'}
              </div>
              <div className="text-[11px] text-[#CCFF00] font-mono">
                ⚡ 48-Hour Rapid Delivery Window
              </div>
              <button
                type="button"
                onClick={() => {
                  playFuturisticChime('success');
                  onSelectTier(activeCelebration === 'wedding' ? 'wedding' : 'birthday');
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors"
              >
                Configure Celebration Suite &rarr;
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
