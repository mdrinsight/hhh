import React, { useState } from 'react';
import { ExternalLink, Play, Sparkles, Eye, CheckCircle2, Layers, X, Maximize2 } from 'lucide-react';
import { MARZOFT_PORTFOLIO } from '../data/marzoftData';
import { PortfolioItem } from '../types';
import { playFuturisticChime } from '../utils/audio';

interface PortfolioProps {
  onOpenConfigurator: () => void;
  activeSandboxIndex: number | null;
  onOpenSandbox: (index: number) => void;
  onCloseSandbox: () => void;
}

export const PortfolioShowcase: React.FC<PortfolioProps> = ({
  onOpenConfigurator,
  activeSandboxIndex,
  onOpenSandbox,
  onCloseSandbox
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'LUXURY INVITATIONS', 'ECOSYSTEM PORTALS'];

  const filteredItems = MARZOFT_PORTFOLIO.filter((item) => {
    if (selectedCategory === 'ALL') return true;
    if (selectedCategory === 'LUXURY INVITATIONS') {
      return item.id === 'wedding' || item.id === 'birthday';
    }
    return item.id !== 'wedding' && item.id !== 'birthday';
  });

  const activeItem: PortfolioItem | null = activeSandboxIndex !== null ? MARZOFT_PORTFOLIO[activeSandboxIndex] : null;

  return (
    <section id="showcase" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07070e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[11px] font-mono text-[#00F0FF] uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            // LIVE PROTOTYPE ECOSYSTEM
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            Proof, Not Promises. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#CCFF00] to-[#8B5CF6]">
              Test Our Live Frameworks
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            Every prototype below is a live, interactive engineering deployment. Click any prototype to activate the Sandbox portal.
          </p>

          {/* Filter Pills */}
          <div className="flex justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playFuturisticChime('toggle');
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                    : 'bg-[#12121f] text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item) => {
            const originalIndex = MARZOFT_PORTFOLIO.findIndex((p) => p.id === item.id);
            return (
              <div
                key={item.id}
                className="rounded-3xl bg-[#0d0d16] border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1.5 shadow-xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              >
                {/* Visual Preview Header */}
                <div className="relative h-52 overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d16] via-transparent to-black/40" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span 
                      className="px-2.5 py-1 rounded-md text-[9px] font-mono font-bold tracking-widest uppercase bg-black/80 border text-white"
                      style={{ borderColor: item.themeColor }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Quick Play Trigger Button */}
                  <button
                    type="button"
                    onClick={() => {
                      playFuturisticChime('click');
                      onOpenSandbox(originalIndex);
                    }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs"
                    aria-label={`Open ${item.title} interactive sandbox`}
                  >
                    <span className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs uppercase font-mono flex items-center gap-2 shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-3.5 h-3.5 fill-black" />
                      Activate Sandbox
                    </span>
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold font-['Syne',sans-serif] text-white group-hover:text-[#00F0FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>

                  {/* Feature Pills */}
                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    {item.features.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-[11px] text-gray-300 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playFuturisticChime('click');
                        onOpenSandbox(originalIndex);
                      }}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-[#00F0FF] hover:text-black border border-white/10 hover:border-transparent text-gray-300 font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Test Demo</span>
                    </button>
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white border border-white/10 transition-colors"
                      title="Open in new tab"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Sandbox Portal Modal */}
        {activeItem && activeSandboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col p-2 sm:p-6 animate-in fade-in duration-200">
            
            {/* Sandbox Header */}
            <div className="w-full max-w-6xl mx-auto mb-3 px-4 py-3 bg-[#10101c] border border-white/15 rounded-2xl flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-ping" />
                <div>
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                    MARZOFT_SANDBOX // {activeItem.title}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">
                    Live production framework stream
                  </span>
                </div>
              </div>

              {/* Portal Selector & Controls */}
              <div className="flex items-center gap-2">
                <a
                  href={activeItem.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-mono flex items-center gap-1.5 transition-colors"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Full Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    playFuturisticChime('click');
                    onCloseSandbox();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-300 text-xs font-mono uppercase tracking-wider flex items-center gap-1 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Quick Demo Switcher Tabs */}
            <div className="w-full max-w-6xl mx-auto mb-2 flex items-center gap-1.5 overflow-x-auto pb-1 hide-scrollbar">
              <span className="text-[10px] font-mono text-gray-500 uppercase px-2 shrink-0">Switch Demo:</span>
              {MARZOFT_PORTFOLIO.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    playFuturisticChime('click');
                    onOpenSandbox(idx);
                  }}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono whitespace-nowrap transition-all shrink-0 ${
                    idx === activeSandboxIndex
                      ? 'bg-[#00F0FF] text-black font-bold'
                      : 'bg-[#151522] text-gray-400 hover:text-white border border-white/5'
                  }`}
                >
                  {p.title.replace('Marzoft ', '')}
                </button>
              ))}
            </div>

            {/* Sandbox iFrame Viewport */}
            <div className="w-full max-w-6xl mx-auto flex-grow rounded-2xl overflow-hidden border border-white/15 bg-black shadow-inner relative">
              <iframe
                src={activeItem.demoUrl}
                title={activeItem.title}
                className="w-full h-full border-0"
                allow="fullscreen; clipboard-write;"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
