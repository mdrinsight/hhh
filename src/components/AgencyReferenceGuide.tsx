import React, { useState } from 'react';
import { BookOpen, CheckSquare, AlertTriangle, ExternalLink, Code2, Sparkles, Compass, Lightbulb } from 'lucide-react';
import { REFERENCE_SITES, HTML_AUDIT_POINTS } from '../data/marzoftData';
import { playFuturisticChime } from '../utils/audio';

export const AgencyReferenceGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'references' | 'audit' | 'checklist'>('references');

  const agencyMustHaves = [
    {
      title: '1. The 3-Second Value Anchor',
      desc: 'Top developer sites never say "We build websites." They state the financial or emotional outcome (e.g. "We turn casual visitors into high-ticket clients").'
    },
    {
      title: '2. Live Interactive Proof Sandboxes',
      desc: 'Static screenshots don\'t convert skeptical clients. Interactive live demos (like Marzoft\'s sandbox viewer) prove your engineering competence instantly.'
    },
    {
      title: '3. Frictionless 1-Tap Booking',
      desc: 'Forms with 15 fields get 80% abandonment. Modern agency sites use 1-click WhatsApp handshakes with pre-formatted quote details.'
    },
    {
      title: '4. Memorable Personality & Relatability',
      desc: 'Corporate robots get forgotten. Adding relatable client-developer humor, interactive avatars, and bold opinions establishes immediate authority.'
    },
    {
      title: '5. Transparent Pricing Tiers & Timeline Guarantees',
      desc: 'Vague "Contact for quote" scares small business owners away. Clear Start, Pro, and Elite tiers with 3-5 day turnaround estimates build rapid trust.'
    }
  ];

  return (
    <section id="agency-models" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#090912] border-t border-b border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[11px] font-mono text-[#D4AF37] uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            // MASTERCLASS & BASE CODE AUDIT
          </div>
          <h2 className="text-3xl sm:text-5xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            How Top Web Developers Win. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#CCFF00] to-[#00F0FF]">
              5+ References & Code Audit
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            A comprehensive breakdown of the world's most successful developer sites and a deep architectural review of the original Marzoft prototype.
          </p>

          {/* Tab Selector */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => {
                playFuturisticChime('toggle');
                setActiveTab('references');
              }}
              className={`px-5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeTab === 'references'
                  ? 'bg-[#D4AF37] text-black font-bold shadow-lg'
                  : 'bg-[#141422] text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              5+ Best Agency References
            </button>

            <button
              type="button"
              onClick={() => {
                playFuturisticChime('toggle');
                setActiveTab('audit');
              }}
              className={`px-5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeTab === 'audit'
                  ? 'bg-[#D4AF37] text-black font-bold shadow-lg'
                  : 'bg-[#141422] text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              Base HTML File Audit & Fixes
            </button>

            <button
              type="button"
              onClick={() => {
                playFuturisticChime('toggle');
                setActiveTab('checklist');
              }}
              className={`px-5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeTab === 'checklist'
                  ? 'bg-[#D4AF37] text-black font-bold shadow-lg'
                  : 'bg-[#141422] text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              Must-Have Agency Features
            </button>
          </div>
        </div>

        {/* TAB 1: 5+ Reference Sites Analysis */}
        {activeTab === 'references' && (
          <div className="space-y-6 animate-fade-in">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-300 font-sans flex items-center gap-3">
              <Lightbulb className="w-5 h-5 text-[#CCFF00] shrink-0" />
              <span>
                <strong>Developer Strategy Insight:</strong> The best web agencies never build "boring brochures." They turn their site into an interactive showcase that proves their craftsmanship before the client even sends a message.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REFERENCE_SITES.map((site, sIdx) => (
                <div
                  key={sIdx}
                  className="p-6 rounded-3xl bg-[#0c0c16] border border-white/10 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-white font-['Syne',sans-serif]">
                        {site.name}
                      </h3>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-[#CCFF00] transition-colors"
                        title="Visit reference site"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      {site.whyItWorks}
                    </p>

                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] font-mono text-gray-300">
                      <span className="text-[#D4AF37] block font-bold mb-1">🧠 PSYCHOLOGICAL HOOK:</span>
                      {site.psychologicalHook}
                    </div>

                    <div className="space-y-1.5 pt-2">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">Key Features:</span>
                      {site.keyFeatures.map((feat, fIdx) => (
                        <div key={fIdx} className="text-[11px] text-gray-400 flex items-start gap-2">
                          <span className="text-[#CCFF00]">&bull;</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-[#00F0FF]">
                    <span className="font-bold">⚡ Applied in Marzoft:</span> {site.marzoftTakeaway}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Base HTML File Audit & Critical Fixes */}
        {activeTab === 'audit' && (
          <div className="space-y-6 animate-fade-in">
            <div className="p-5 rounded-2xl bg-gradient-to-r from-red-950/40 via-[#12121f] to-[#12121f] border border-red-500/30">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h3 className="text-sm font-bold font-mono text-white uppercase">
                  Deep Engineering Review of your original index.html file
                </h3>
              </div>
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                Your base HTML file had fantastic creative vision (3D card stacking, founder SVGs, live demo iframe overlays). However, it suffered from 4 major architectural & conversion bottlenecks that we have systematically solved in this modern React deployment.
              </p>
            </div>

            <div className="space-y-4">
              {HTML_AUDIT_POINTS.map((point, pIdx) => (
                <div
                  key={pIdx}
                  className="p-6 rounded-2xl bg-[#0c0c16] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-[#CCFF00]">
                      {point.category}
                    </span>
                    <div className="text-xs text-gray-400 font-sans mt-3">
                      <strong className="text-white block font-mono">Why this matters:</strong>
                      {point.whyItMatters}
                    </div>
                  </div>

                  <div className="lg:col-span-4 p-4 rounded-xl bg-red-950/20 border border-red-500/20 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase text-red-400 font-bold">
                      ❌ Original Base HTML State:
                    </div>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed">
                      {point.originalState}
                    </p>
                  </div>

                  <div className="lg:col-span-5 p-4 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/20 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase text-[#CCFF00] font-bold">
                      ✅ Marzoft React 19 Upgrade:
                    </div>
                    <p className="text-xs text-gray-200 font-sans leading-relaxed">
                      {point.improvedState}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Agency Must-Have Checklist */}
        {activeTab === 'checklist' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            {agencyMustHaves.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#0c0c16] border border-white/10 flex items-start gap-4 hover:border-[#CCFF00]/40 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/20 flex items-center justify-center text-[#CCFF00] shrink-0 font-mono font-bold">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-['Syne',sans-serif] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
