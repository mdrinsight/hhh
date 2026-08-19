import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQS } from '../data/marzoftData';
import { playFuturisticChime } from '../utils/audio';

interface FaqProps {
  onOpenConfigurator: () => void;
}

export const FaqSection: React.FC<FaqProps> = ({ onOpenConfigurator }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    playFuturisticChime('toggle');
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#090910] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[11px] font-mono text-[#8B5CF6] uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            // COMMON CLIENT QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#CCFF00] to-[#00F0FF]">
              Clarifications
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            Everything you need to know about working with Marzoft Technologies.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0e0e18] border border-white/10 overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => handleToggle(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-semibold text-white text-sm sm:text-base font-['Syne',sans-serif] hover:text-[#CCFF00] transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180 text-[#CCFF00]' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed border-t border-white/5 pt-4 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#141424] to-[#0a0a12] border border-white/10 text-center space-y-4">
          <h3 className="text-lg font-bold font-['Syne',sans-serif] text-white">
            Have a custom idea or question?
          </h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Talk directly to founders Rasool & CK on WhatsApp right now to get a customized roadmap.
          </p>
          <button
            type="button"
            onClick={() => {
              playFuturisticChime('success');
              onOpenConfigurator();
            }}
            className="px-6 py-3 rounded-xl bg-[#CCFF00] text-black font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-white transition-all shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span>Start Free Consultation Call</span>
          </button>
        </div>

      </div>
    </section>
  );
};
