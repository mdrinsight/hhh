import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, ArrowUpRight, MessageSquareCode, Sparkles } from 'lucide-react';
import { isAudioEnabled, toggleAudioEngine, playFuturisticChime } from '../utils/audio';

interface NavbarProps {
  onOpenConfigurator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConfigurator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    setSoundOn(isAudioEnabled());
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const nextState = toggleAudioEngine();
    setSoundOn(nextState);
    if (nextState) {
      playFuturisticChime('toggle');
    }
  };

  const navLinks = [
    { label: 'Why Website?', href: '#why-website' },
    { label: 'Loss Calculator', href: '#calculator' },
    { label: 'Funny Dev Chat', href: '#chat-simulator' },
    { label: 'Live Showcase', href: '#showcase' },
    { label: '5+ Best Sites', href: '#agency-models' },
    { label: 'Founders', href: '#founders' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-black/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo - Artistic Flair MT Badge */}
        <a 
          href="#hero" 
          onClick={() => playFuturisticChime('click')}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm shadow-md group-hover:bg-[#a3e635] transition-colors">
            <span className="text-black font-black text-xs font-mono tracking-tighter">MT</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-['Syne',sans-serif] font-black text-sm sm:text-base tracking-tighter text-white uppercase group-hover:text-[#a3e635] transition-colors">
                MARZOFT TECHNOLOGIES
              </span>
            </div>
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
              Salem &bull; Global Studio
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links - Artistic Flair */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-white/60">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => playFuturisticChime('click')}
              className="text-white/60 hover:text-white transition-colors hover:border-b hover:border-[#a3e635] pb-0.5"
            >
              {link.label}
            </a>
          ))}
          <span className="text-[#a3e635] flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] animate-ping" />
            Available Now
          </span>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleSoundToggle}
            aria-label="Toggle Sound Effects"
            className="px-2.5 py-1.5 bg-white/5 border border-white/10 text-gray-300 hover:text-[#a3e635] hover:border-[#a3e635]/40 transition-all flex items-center gap-1.5 text-xs font-mono"
            title={soundOn ? 'Sound Effects Enabled' : 'Enable Futuristic UI Sound Effects'}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5 text-[#a3e635]" /> : <VolumeX className="w-3.5 h-3.5 text-gray-500" />}
            <span className="hidden sm:inline text-[10px] tracking-widest">{soundOn ? 'SFX ON' : 'SFX'}</span>
          </button>

          {/* Quick WhatsApp Dispatch CTA - Artistic Flair High Contrast */}
          <button
            type="button"
            onClick={() => {
              playFuturisticChime('success');
              onOpenConfigurator();
            }}
            className="relative group overflow-hidden px-4 sm:px-5 py-2 bg-white text-black font-black text-xs uppercase tracking-[0.15em] flex items-center gap-2 hover:bg-[#a3e635] transition-colors shadow-lg active:scale-98"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initiate</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => {
              playFuturisticChime('click');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 bg-white/5 border border-white/10 text-gray-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 px-4 pt-3 pb-6 bg-[#090910] border-b border-white/10 backdrop-blur-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            <div className="px-3 py-2 text-[10px] font-mono text-[#CCFF00] tracking-widest uppercase border-b border-white/5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
              MARZOFT NAVIGATION MATRIX
            </div>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  playFuturisticChime('click');
                  setMobileMenuOpen(false);
                }}
                className="text-sm font-medium text-gray-200 hover:text-[#CCFF00] px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-gray-600 font-mono">→</span>
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConfigurator();
                }}
                className="w-full py-3 rounded-xl bg-[#CCFF00] text-black font-black text-xs uppercase tracking-widest text-center shadow-lg shadow-[#CCFF00]/20"
              >
                ⚡ Start Project On WhatsApp
              </button>
              <a
                href="https://wa.me/917418873664?text=Hi%20Marzoft,%20I%20want%20to%20build%20a%20website!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-mono text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <MessageSquareCode className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
