import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, XCircle, TrendingUp, Search, Clock, Award, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { playFuturisticChime } from '../utils/audio';

interface WhyWebsiteProps {
  onOpenConfigurator: () => void;
}

export const WhyWebsiteBrainwash: React.FC<WhyWebsiteProps> = ({ onOpenConfigurator }) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'realities'>('comparison');

  return (
    <section id="why-website" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07070d] border-t border-b border-white/5 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#CCFF00]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-950/40 border border-red-500/20 text-[11px] font-mono text-red-400 uppercase tracking-widest">
            <ShieldAlert className="w-3.5 h-3.5" />
            // THE HARSH BUSINESS REALITY
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            Why Your Business Is <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-[#CCFF00]">
              Silently Losing Customers
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-400 font-sans leading-relaxed">
            When someone hears your business name, the very first thing they do is pull out their phone and Google it. If they find nothing, they don't call you — they buy from your competitor.
          </p>

          {/* Interactive Toggle */}
          <div className="flex justify-center pt-4">
            <div className="inline-flex p-1 rounded-xl bg-[#12121e] border border-white/10">
              <button
                type="button"
                onClick={() => {
                  playFuturisticChime('toggle');
                  setActiveTab('comparison');
                }}
                className={`px-5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  activeTab === 'comparison'
                    ? 'bg-[#CCFF00] text-black font-bold shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Direct Comparison
              </button>
              <button
                type="button"
                onClick={() => {
                  playFuturisticChime('toggle');
                  setActiveTab('realities');
                }}
                className={`px-5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  activeTab === 'realities'
                    ? 'bg-[#CCFF00] text-black font-bold shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                The 4 Brutal Truths
              </button>
            </div>
          </div>
        </div>

        {/* TAB 1: Direct Side-By-Side Comparison */}
        {activeTab === 'comparison' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch animate-fade-in">
            
            {/* Without Website Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0e0a0a] border border-red-900/30 relative overflow-hidden flex flex-col justify-between group hover:border-red-500/40 transition-all shadow-xl">
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-red-950/80 text-red-400 border-b border-l border-red-500/20 text-[10px] font-mono font-bold tracking-widest uppercase rounded-bl-xl">
                THE GHOST BUSINESS
              </div>

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-['Syne',sans-serif]">Operating Without A Website</h3>
                    <p className="text-xs text-gray-500 font-mono">Relying only on Instagram, word of mouth, or WhatsApp status</p>
                  </div>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-gray-400">
                  <li className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong className="text-gray-200">Zero Google Search Existence:</strong> When local buyers search "best salon in Salem" or "caterers near me", you are 100% invisible.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong className="text-gray-200">Manual DM Exhaustion:</strong> You waste 3 hours every day typing the same prices, sending 40 photos, and answering "PP please".</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong className="text-gray-200">Low Price Perception:</strong> Without a polished website, clients treat you like a casual amateur and negotiate for heavy discounts.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong className="text-gray-200">Algorithm Hostage:</strong> When Instagram reach drops or your account gets reported, your entire business revenue stops overnight.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 text-[11px] font-mono text-red-400/80 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Estimated Customer Drop-off Rate: ~68%</span>
              </div>
            </div>

            {/* With Marzoft Website Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#090d0b] border border-[#CCFF00]/30 relative overflow-hidden flex flex-col justify-between group hover:border-[#CCFF00]/60 transition-all shadow-[0_0_40px_rgba(204,255,0,0.05)]">
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#CCFF00] text-black text-[10px] font-mono font-black tracking-widest uppercase rounded-bl-xl shadow-lg">
                THE MARZOFT ADVANTAGE
              </div>

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-['Syne',sans-serif]">Powered By Marzoft Technologies</h3>
                    <p className="text-xs text-gray-400 font-mono">Modern interactive web system + Automated WhatsApp booking engine</p>
                  </div>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-gray-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                    <span><strong className="text-white">Instant Verified Trust:</strong> Custom domain (.com / .in), SSL security badge, and modern branding make you look like an industry leader.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                    <span><strong className="text-white">1-Click WhatsApp Conversion:</strong> Clients explore your visual menu/services, customize their booking, and hit WhatsApp with an order slip ready.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                    <span><strong className="text-white">Command Premium Pricing:</strong> A luxury digital experience commands 2x to 4x higher pricing without client pushback.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                    <span><strong className="text-white">24/7 Automated Revenue Machine:</strong> Your website presents your case study, testimonials, and booking flow while you sleep.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="text-[11px] font-mono text-[#CCFF00] flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Average Conversion Boost: +140%</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playFuturisticChime('click');
                    onOpenConfigurator();
                  }}
                  className="text-xs font-mono font-bold text-black bg-[#CCFF00] px-3 py-1.5 rounded-lg hover:bg-white transition-colors uppercase"
                >
                  Upgrade My Brand &rarr;
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: The 4 Brutal Truths */}
        {activeTab === 'realities' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            
            <div className="p-6 rounded-2xl bg-[#0e0e18] border border-white/10 hover:border-[#CCFF00]/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/20 flex items-center justify-center text-[#CCFF00] font-mono font-bold">
                <Search className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white font-['Syne',sans-serif]">1. The "Google Ghost" Syndrome</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                86% of customers check Google before spending over ₹1,000. If your business doesn't appear with a fast, verified website, their brain immediately categorizes your company as unverified or outdated.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0e0e18] border border-white/10 hover:border-[#00F0FF]/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] font-mono font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white font-['Syne',sans-serif]">2. Friction Destroys Sales</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Forcing clients to wait 4 hours for you to reply to an Instagram DM is business suicide. Modern consumers demand instant browsing, clear pricing, and 1-tap WhatsApp booking.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0e0e18] border border-white/10 hover:border-[#8B5CF6]/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6] font-mono font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white font-['Syne',sans-serif]">3. High-Ticket Perception</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Why do luxury brands charge ₹50,000 for a handbag while a roadside vendor charges ₹500? Presentation and prestige. A Marzoft website gives your brand an immediate luxury aura.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0e0e18] border border-white/10 hover:border-amber-400/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 font-mono font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white font-['Syne',sans-serif]">4. You Own Your Audience</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                You do not own Instagram or Facebook. When Meta changes its algorithm or disables your account, your business goes dark. Your website domain is your permanent, indestructible digital property.
              </p>
            </div>

          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#121220] via-[#0c0c16] to-[#121220] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-sm font-bold text-white font-['Syne',sans-serif] uppercase tracking-wide">
              Ready to stop losing customers to competitors?
            </div>
            <p className="text-xs text-gray-400 font-sans mt-1">
              Marzoft builds your high-converting website in just 3–5 business days.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playFuturisticChime('success');
              onOpenConfigurator();
            }}
            className="px-6 py-3 rounded-xl bg-[#CCFF00] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(204,255,0,0.3)] shrink-0"
          >
            <span>Configure My Website Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
