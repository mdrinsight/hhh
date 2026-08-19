import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyWebsiteBrainwash } from './components/WhyWebsiteBrainwash';
import { RoiCalculator } from './components/RoiCalculator';
import { ClientChatSimulator } from './components/ClientChatSimulator';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { AgencyReferenceGuide } from './components/AgencyReferenceGuide';
import { FoundersSection } from './components/FoundersSection';
import { PricingTiers } from './components/PricingTiers';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ScopeConfigurator } from './components/ScopeConfigurator';
import { TierType } from './types';
import { MessageSquareCode, Sparkles } from 'lucide-react';
import { playFuturisticChime } from './utils/audio';

export default function App() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TierType>('pro');
  const [activeSandboxIndex, setActiveSandboxIndex] = useState<number | null>(null);

  const handleOpenConfigurator = (tier: TierType = 'pro') => {
    setSelectedTier(tier);
    setConfiguratorOpen(true);
    playFuturisticChime('woosh');
  };

  const handleCloseConfigurator = () => {
    setConfiguratorOpen(false);
  };

  const handleOpenSandbox = (index: number) => {
    setActiveSandboxIndex(index);
    playFuturisticChime('woosh');
  };

  const handleCloseSandbox = () => {
    setActiveSandboxIndex(null);
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white flex flex-col selection:bg-[#CCFF00] selection:text-black">
      
      {/* Navigation */}
      <Navbar onOpenConfigurator={() => handleOpenConfigurator('pro')} />

      {/* Main Content Stream */}
      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenConfigurator={() => handleOpenConfigurator('pro')}
          onOpenSandbox={handleOpenSandbox}
        />

        {/* 2. The Conversion Engine: Why Your Business Needs A Website */}
        <WhyWebsiteBrainwash onOpenConfigurator={() => handleOpenConfigurator('pro')} />

        {/* 3. Interactive Revenue Loss & ROI Calculator */}
        <RoiCalculator onOpenConfigurator={() => handleOpenConfigurator('pro')} />

        {/* 4. Funny & Relatable Client-Dev WhatsApp Chat Simulator */}
        <ClientChatSimulator onOpenConfigurator={() => handleOpenConfigurator('pro')} />

        {/* 5. Live Interactive Showcase & Sandboxes */}
        <PortfolioShowcase
          onOpenConfigurator={() => handleOpenConfigurator('pro')}
          activeSandboxIndex={activeSandboxIndex}
          onOpenSandbox={handleOpenSandbox}
          onCloseSandbox={handleCloseSandbox}
        />

        {/* 6. 5+ Reference Developer Sites Breakdown & Base HTML Audit */}
        <AgencyReferenceGuide />

        {/* 7. The Human Co-Founders: Rasool & CK */}
        <FoundersSection />

        {/* 8. Investment Packages & Celebration Micro-Suites */}
        <PricingTiers onSelectTier={(tier) => handleOpenConfigurator(tier)} />

        {/* 9. Frequently Asked Questions */}
        <FaqSection onOpenConfigurator={() => handleOpenConfigurator('pro')} />

      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Scope Configurator & WhatsApp Dispatcher Modal */}
      <ScopeConfigurator
        isOpen={configuratorOpen}
        onClose={handleCloseConfigurator}
        selectedTier={selectedTier}
        onTierChange={setSelectedTier}
      />

      {/* Floating Speed-Dial WhatsApp Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <a
          href="https://wa.me/917418873664?text=Hi%20Marzoft%20Technologies,%20I'm%20on%20your%20website%20and%20want%20to%20consult%20for%20our%20project!"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playFuturisticChime('success')}
          className="p-4 rounded-full bg-[#25D366] text-black hover:scale-110 active:scale-95 shadow-[0_0_25px_rgba(37,211,102,0.5)] transition-all flex items-center justify-center group"
          title="Direct WhatsApp with Co-Founder Rasool"
          aria-label="Direct WhatsApp chat"
        >
          <MessageSquareCode className="w-6 h-6 fill-black text-black" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-bold font-mono pl-0 group-hover:pl-2">
            Chat on WhatsApp
          </span>
        </a>
      </div>

    </div>
  );
}
