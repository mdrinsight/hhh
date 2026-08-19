import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, MessageCircle, Play } from 'lucide-react';
import { playFuturisticChime } from '../utils/audio';

interface HeroProps {
  onOpenConfigurator: () => void;
  onOpenSandbox: (index: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConfigurator, onOpenSandbox }) => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black grid-matrix-bg">
      {/* Artistic Flair Atmospheric Corner Orbs */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-cyan-600 rounded-full blur-[120px] opacity-20 pointer-events-none -z-10" />
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-lime-500 rounded-full blur-[120px] opacity-15 pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Artistic Flair Badge Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6 animate-fade-in">
          <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] uppercase font-mono text-[#22d3ee] tracking-widest">
            Est. 2024
          </span>
          <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] uppercase font-mono text-white/50 tracking-widest">
            Agency-X Framework
          </span>
          <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] uppercase font-mono text-[#a3e635] tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] animate-ping" />
            Salem &bull; Global Web Engine
          </span>
        </div>

        {/* Main Punchy Artistic Headline */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-['Syne',sans-serif] font-black tracking-tight leading-[0.88] uppercase text-white">
            If you are not <br />
            <span className="text-outline-white inline-block hover:text-outline-lime transition-all duration-300">
              online
            </span> <br />
            you don't exist.
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/60 font-sans leading-relaxed">
            Rasool, CK & The Team specialize in converting offline businesses into global digital powerhouses. We don't just build sites; we build digital authority engines that force your clients to trust you.
          </p>

          {/* Avatar Proof Stack & Stat Counter - Artistic Flair Pattern */}
          <div className="flex flex-wrap items-center justify-center gap-6 py-2">
            <div className="flex -space-x-3 items-center">
              <div className="w-11 h-11 rounded-full border-2 border-black bg-neutral-800 flex items-center justify-center text-xs font-mono font-bold text-white shadow-md">
                MR
              </div>
              <div className="w-11 h-11 rounded-full border-2 border-black bg-neutral-700 flex items-center justify-center text-xs font-mono font-bold text-white shadow-md">
                CK
              </div>
              <div className="w-11 h-11 rounded-full border-2 border-black bg-[#a3e635] flex items-center justify-center text-black text-xs font-mono font-black shadow-md">
                +8
              </div>
            </div>
            <div className="text-xs uppercase font-mono text-left leading-tight border-l border-white/15 pl-4">
              <span className="block text-white font-bold tracking-wider">140+ Projects Delivered</span>
              <span className="block text-white/40 tracking-wider">98.2% Client Brainwashed</span>
            </div>
          </div>

          {/* Primary Interactive Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-xl mx-auto">
            <button
              type="button"
              onClick={() => {
                playFuturisticChime('success');
                onOpenConfigurator();
              }}
              className="w-full sm:flex-1 py-5 px-6 bg-white text-black text-center font-black uppercase tracking-[0.2em] text-xs sm:text-sm hover:bg-[#a3e635] transition-colors shadow-2xl flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-4 h-4" />
              <span>Initiate Project (WhatsApp)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => {
                playFuturisticChime('click');
                onOpenSandbox(0);
              }}
              className="w-full sm:w-auto py-5 px-6 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:border-[#22d3ee]/50"
            >
              <Play className="w-3.5 h-3.5 text-[#22d3ee]" />
              <span>Live Portals</span>
            </button>
          </div>

          {/* Speed Indicator Widget */}
          <div className="max-w-md mx-auto p-4 bg-white/5 border border-white/10 rounded-xl text-left mt-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                Marzoft Production Velocity
              </span>
              <span className="text-lg font-mono text-[#a3e635] font-bold">
                99/100
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="w-[99%] h-full bg-[#a3e635] shadow-[0_0_10px_#a3e635]" />
            </div>
          </div>

          {/* 3 Core High-Contrast Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl mx-auto pt-4 text-left">
            <div className="p-4 bg-white/[0.02] border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#a3e635]">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase font-mono tracking-wider">3–5 Days Delivery</div>
                <div className="text-[10px] text-white/40 font-mono">Zero agency delays</div>
              </div>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#22d3ee]">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase font-mono tracking-wider">1-Click WhatsApp</div>
                <div className="text-[10px] text-white/40 font-mono">Instant ready orders</div>
              </div>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-white">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase font-mono tracking-wider">Free Custom Domain</div>
                <div className="text-[10px] text-white/40 font-mono">1 Year DNS + SSL included</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Floating scroll reminder */}
      <div className="mt-12 flex items-center gap-2 text-[10px] font-mono text-white/30 uppercase tracking-widest">
        <span>&darr; Scroll down to see why offline businesses are losing revenue &darr;</span>
      </div>
    </section>
  );
};
