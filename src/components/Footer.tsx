import React, { useState } from 'react';
import { MessageSquareCode, Phone, MapPin, Shield, FileText, RefreshCw, Cookie, X, ArrowUpRight } from 'lucide-react';
import { playFuturisticChime } from '../utils/audio';

export const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const policies: Record<string, { title: string; content: string }> = {
    privacy: {
      title: 'Privacy & Data Governance Policy',
      content: `At Marzoft Technologies, we respect your privacy. All project requirements, business data, and contact credentials submitted via our platform or direct WhatsApp routing are held strictly confidential and never sold or shared with third parties. We use secure edge hosting and encrypted data channels for all client assets.`
    },
    terms: {
      title: 'Terms of Service & Delivery Standards',
      content: `All web development projects undertaken by Marzoft Technologies follow agile sprint milestones. Turnaround commitments (3-5 days for Start, 7-10 days for Pro) begin upon receipt of initial project brief and assets. Standard agreements include post-launch support and warranty against functional bugs.`
    },
    refund: {
      title: 'Satisfaction & Milestone Guarantee',
      content: `We prioritize client satisfaction. If our initial design direction does not meet your agreed specification brief during the first prototype review phase, we will revise the layout until full satisfaction or refund unutilized development deposits as per your custom engagement agreement.`
    },
    cookies: {
      title: 'Cookie & Storage Policy',
      content: `Marzoft Technologies uses minimal, privacy-friendly local storage only for UI preferences (such as audio synthesizer state). We do not run invasive tracking cookies or sell visitor telemetry.`
    }
  };

  const handleOpenPolicy = (key: string) => {
    playFuturisticChime('click');
    setActivePolicy(key);
  };

  const handleClosePolicy = () => {
    playFuturisticChime('click');
    setActivePolicy(null);
  };

  return (
    <footer className="bg-[#040407] border-t border-white/10 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#CCFF00] flex items-center justify-center text-black font-black text-sm shadow-[0_0_15px_#CCFF00]">
                M
              </div>
              <span className="font-['Syne',sans-serif] font-black text-lg tracking-wider uppercase text-white">
                MARZOFT TECHNOLOGIES
              </span>
            </div>
            <p className="text-xs text-gray-400 font-sans leading-relaxed max-w-md">
              Engineering high-velocity web applications, spatial luxury micro-experiences, and high-converting business portals. Salem to the global stage.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <MapPin className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>Salem, Tamil Nadu &bull; Serving Clients Worldwide</span>
            </div>
          </div>

          {/* Quick Direct WhatsApp Founder Lines */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono text-[#CCFF00] uppercase font-bold tracking-wider">
              // FOUNDER DIRECT LINES
            </div>
            <ul className="space-y-2 text-xs font-sans text-gray-400">
              <li>
                <a
                  href="https://wa.me/917418873664?text=Hi%20Rasool,%20I%20want%20to%20build%20a%20website%20with%20Marzoft!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#CCFF00] transition-colors flex items-center gap-2"
                >
                  <MessageSquareCode className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Mohammed Rasool (CTO): +91 74188 73664</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917845799263?text=Hi%20CK,%20I%20want%20to%20build%20a%20website%20with%20Marzoft!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#CCFF00] transition-colors flex items-center gap-2"
                >
                  <MessageSquareCode className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Chakravarthi N (UX Lead): +91 78457 99263</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Governance & Policies */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono text-gray-400 uppercase font-bold tracking-wider">
              // GOVERNANCE & POLICIES
            </div>
            <ul className="space-y-2 text-xs font-mono text-gray-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleOpenPolicy('privacy')}
                  className="hover:text-[#CCFF00] transition-colors flex items-center gap-1.5"
                >
                  <Shield className="w-3 h-3 text-[#CCFF00]" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleOpenPolicy('terms')}
                  className="hover:text-[#CCFF00] transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3 h-3 text-[#CCFF00]" />
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleOpenPolicy('refund')}
                  className="hover:text-[#CCFF00] transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3 h-3 text-[#CCFF00]" />
                  <span>Satisfaction Guarantee</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleOpenPolicy('cookies')}
                  className="hover:text-[#CCFF00] transition-colors flex items-center gap-1.5"
                >
                  <Cookie className="w-3 h-3 text-[#CCFF00]" />
                  <span>Cookie & Storage</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Strip - Artistic Flair Aesthetic */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-white/30 uppercase tracking-tighter">
          <div>&copy; {new Date().getFullYear()} MARZOFT TECHNOLOGIES — ALL RIGHTS RESERVED</div>
          <div className="text-white/60 font-semibold">BUILT BY RASOOL, CK & TEAM — NO TEMPLATES ALLOWED</div>
          <div className="text-[#a3e635]">11.6643 N, 78.1460 E</div>
        </div>

      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-[#0c0c16] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              type="button"
              onClick={handleClosePolicy}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-[10px] font-mono text-[#CCFF00] uppercase font-bold tracking-widest mb-1">
              // OFFICIAL MARZOFT PROTOCOL
            </div>
            <h3 className="text-xl font-bold font-['Syne',sans-serif] text-white mb-4">
              {policies[activePolicy].title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
              {policies[activePolicy].content}
            </p>
            <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
              <button
                type="button"
                onClick={handleClosePolicy}
                className="px-5 py-2 rounded-xl bg-white/10 text-white font-mono text-xs hover:bg-white hover:text-black transition-colors"
              >
                Close Protocol
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
