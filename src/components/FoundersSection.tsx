import React, { useState } from 'react';
import { ShieldCheck, MessageSquareCode, ArrowUpRight, GraduationCap, MapPin, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { MARZOFT_FOUNDERS } from '../data/marzoftData';
import { Founder } from '../types';
import { playFuturisticChime } from '../utils/audio';

export const FoundersSection: React.FC = () => {
  const [selectedFounder, setSelectedFounder] = useState<Founder | null>(null);

  const handleOpenFounderModal = (founder: Founder) => {
    playFuturisticChime('woosh');
    setSelectedFounder(founder);
  };

  const handleCloseFounderModal = () => {
    playFuturisticChime('click');
    setSelectedFounder(null);
  };

  return (
    <section id="founders" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050508] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[11px] font-mono text-[#CCFF00] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            // THE HUMAN MINDS BEHIND MARZOFT
          </div>
          <h2 className="text-3xl sm:text-5xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            Built By Engineers, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#00F0FF] to-[#8B5CF6]">
              Not Sales Agencies
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            When you hire Marzoft, you speak directly with the architects writing your code. Zero middleman account managers, zero outsourcing delay.
          </p>
        </div>

        {/* Co-Founders 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {MARZOFT_FOUNDERS.map((founder) => (
            <div
              key={founder.id}
              onClick={() => handleOpenFounderModal(founder)}
              className="p-8 rounded-3xl bg-[#0b0b14] border border-white/10 hover:border-[#CCFF00]/40 transition-all duration-300 flex flex-col justify-between cursor-pointer group shadow-xl hover:shadow-[0_20px_50px_rgba(204,255,0,0.06)] relative overflow-hidden"
            >
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#CCFF00]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex flex-col items-center text-center space-y-6">
                
                {/* SVG Avatar Container */}
                <div className="w-32 h-32 rounded-3xl bg-[#12121e] border border-white/10 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform shadow-inner">
                  <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="22" fill={founder.avatarSkin} />
                    {/* Hair / Cap */}
                    <path d="M28 28C34 22 66 22 72 28C76 34 66 18 50 16C34 16 24 34 28 28Z" fill={founder.avatarHair} />
                    {/* Eyes with wink animation */}
                    <circle cx="42" cy="46" r="3" fill="#000" className="animate-pulse" />
                    <circle cx="58" cy="46" r="3" fill="#000" className="animate-pulse" />
                    {/* Glasses for CK */}
                    {founder.hasGlasses && (
                      <g stroke="#8B5CF6" strokeWidth="2.5">
                        <circle cx="42" cy="46" r="6" fill="none" />
                        <circle cx="58" cy="46" r="6" fill="none" />
                        <line x1="48" y1="46" x2="52" y2="46" />
                      </g>
                    )}
                    {/* Smile */}
                    <path d="M44 57C44 57 46 60 50 60C54 60 56 57 55 57" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Info Text */}
                <div className="space-y-1.5 w-full">
                  <div className="inline-block px-3 py-1 rounded-md bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[10px] font-mono font-bold text-[#CCFF00] uppercase tracking-wider">
                    {founder.role}
                  </div>
                  <h3 className="text-2xl font-bold font-['Syne',sans-serif] text-white pt-2">
                    {founder.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono">
                    {founder.title}
                  </p>
                  <p className="text-xs text-gray-300 font-sans italic pt-2 line-clamp-2">
                    "{founder.tagline}"
                  </p>
                </div>

              </div>

              {/* Action Trigger */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-mono text-gray-400 group-hover:text-[#CCFF00] transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#CCFF00]" />
                  Verified Engineering Dossier
                </span>
                <span className="text-xs font-mono font-bold text-[#CCFF00] group-hover:translate-x-1 transition-transform">
                  [ View Profile ] &rarr;
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Co-Founder Detailed Profile Modal */}
        {selectedFounder && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-2xl bg-[#0c0c16] border border-white/15 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative">
              
              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseFounderModal}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                aria-label="Close Profile Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-white/10 pb-6 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-[#141424] border border-white/10 flex items-center justify-center shrink-0">
                  <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="22" fill={selectedFounder.avatarSkin} />
                    <path d="M28 28C34 22 66 22 72 28C76 34 66 18 50 16C34 16 24 34 28 28Z" fill={selectedFounder.avatarHair} />
                    <circle cx="42" cy="46" r="3" fill="#000" />
                    <circle cx="58" cy="46" r="3" fill="#000" />
                    {selectedFounder.hasGlasses && (
                      <g stroke="#8B5CF6" strokeWidth="2.5">
                        <circle cx="42" cy="46" r="6" fill="none" />
                        <circle cx="58" cy="46" r="6" fill="none" />
                        <line x1="48" y1="46" x2="52" y2="46" />
                      </g>
                    )}
                    <path d="M44 57C44 57 46 60 50 60C54 60 56 57 55 57" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <div className="text-[10px] font-mono text-[#CCFF00] uppercase font-bold tracking-widest">
                    // MARZOFT CORE ARCHITECT
                  </div>
                  <h3 className="text-2xl font-bold font-['Syne',sans-serif] text-white">
                    {selectedFounder.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono">
                    {selectedFounder.role}
                  </p>
                  <p className="text-xs text-gray-400 font-mono flex items-center justify-center sm:justify-start gap-1">
                    <MapPin className="w-3 h-3 text-[#CCFF00]" />
                    Salem, Tamil Nadu, India
                  </p>
                </div>
              </div>

              {/* Bio & Background Data */}
              <div className="space-y-6 text-left font-sans">
                
                {/* Academic & Background */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <div className="text-[11px] font-mono text-gray-400 uppercase font-bold flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#CCFF00]" />
                    Academic & Technical Background
                  </div>
                  <div className="text-xs text-gray-300 space-y-1">
                    <p><strong className="text-white">Institution:</strong> {selectedFounder.college}</p>
                    <p><strong className="text-white">Track:</strong> {selectedFounder.academicTrack}</p>
                    <p><strong className="text-white">School:</strong> {selectedFounder.school}</p>
                    <p><strong className="text-white">Languages:</strong> {selectedFounder.languages.join(' &bull; ')}</p>
                  </div>
                </div>

                {/* Professional Mission */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-[#CCFF00] uppercase font-bold">
                    // PROFESSIONAL MISSION & PHILOSOPHY
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                    {selectedFounder.bio}
                  </p>
                </div>

                {/* Core Skills Spectrum */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-[#CCFF00] uppercase font-bold">
                    // VERIFIED SKILLS MATRIX
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedFounder.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1.5 rounded-lg bg-[#141424] border border-white/10 text-[10px] font-mono text-gray-300 flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#CCFF00]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct WhatsApp Action Button */}
                <div className="pt-4">
                  <a
                    href={selectedFounder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-2xl bg-[#CCFF00] text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(204,255,0,0.4)] hover:bg-white transition-all"
                  >
                    <MessageSquareCode className="w-4 h-4" />
                    <span>Connect Directly With {selectedFounder.name.split(' ')[0]} on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
