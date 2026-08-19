import React, { useState, useEffect } from 'react';
import { Sparkles, MessageSquareCode, Check, ArrowRight, ShieldCheck, Zap, AlertCircle, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TierType } from '../types';
import { playFuturisticChime } from '../utils/audio';

interface ScopeConfiguratorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier: TierType;
  onTierChange: (tier: TierType) => void;
}

export const ScopeConfigurator: React.FC<ScopeConfiguratorProps> = ({
  isOpen,
  onClose,
  selectedTier,
  onTierChange
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('Local Business / Clinic');
  const [targetTimeline, setTargetTimeline] = useState('Standard (5-7 Days)');
  const [projectNotes, setProjectNotes] = useState('');
  const [features, setFeatures] = useState<string[]>([
    '1-Click WhatsApp Ordering / Booking',
    'Custom Domain (.com / .in) Support',
    'Mobile Responsive Optimization'
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const businessCategories = [
    'Hospital / Dental / Wellness Clinic',
    'Cafe / Restaurant / Cloud Kitchen',
    'Real Estate & Luxury Builders',
    'Wedding / Birthday Event Invitation',
    'Bridal Spa & Premium Salon',
    'Retail / Fashion / E-commerce',
    'Personal Brand / Creator / Consultant',
    'Tech Startup / Custom Web Application'
  ];

  const optionalFeatures = [
    '1-Click WhatsApp Ordering / Booking',
    'Custom Domain (.com / .in) Support',
    'Mobile Responsive Optimization',
    'Google SEO & Local Maps Verification',
    '3D Interactive Motion & Visual Effects',
    'Digital Menu / Catalog Matrix',
    'Direct Payment Handshake Integration'
  ];

  const handleFeatureToggle = (feature: string) => {
    playFuturisticChime('toggle');
    if (features.includes(feature)) {
      setFeatures(features.filter((f) => f !== feature));
    } else {
      setFeatures([...features, feature]);
    }
  };

  const handleDispatchToWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      playFuturisticChime('alert');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      playFuturisticChime('alert');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);
    playFuturisticChime('success');

    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    const tierLabels: Record<TierType, string> = {
      start: 'MARZOFT START (Essential)',
      pro: 'MARZOFT PRO (Advanced / Popular)',
      elite: 'MARZOFT ELITE (Bespoke Enterprise)',
      wedding: 'ROYAL WEDDING SUITE (Luxury Invitation)',
      birthday: 'CELESTIAL BIRTHDAY SUITE (Party Portal)'
    };

    const messageText = 
      `⚡ *MARZOFT TECHNOLOGIES — NEW PROJECT BRIEF*\n\n` +
      `👤 *Client Name:* ${name.trim()}\n` +
      `📞 *Phone:* ${phone.trim()}\n` +
      `📧 *Email:* ${email.trim() || 'Not specified'}\n` +
      `🏢 *Business Category:* ${businessType}\n` +
      `🎯 *Selected Package:* ${tierLabels[selectedTier]}\n` +
      `⏳ *Target Timeline:* ${targetTimeline}\n` +
      `🛠️ *Requested Features:*\n${features.map(f => `  • ${f}`).join('\n')}\n\n` +
      `📝 *Project Vision / Notes:*\n${projectNotes.trim() || 'Ready to discuss on call.'}\n\n` +
      `---\n*Sent via Marzoft Web Configurator Engine*`;

    const encodedText = encodeURIComponent(messageText);

    setTimeout(() => {
      window.open(`https://wa.me/917418873664?text=${encodedText}`, '_blank');
      setIsSubmitting(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-[#0b0b14] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            playFuturisticChime('click');
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          aria-label="Close Configurator"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 border-b border-white/10 pb-6 mb-8 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[10px] font-mono font-bold text-[#CCFF00] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            // DIRECT FOUNDER INTAKE GATEWAY
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-['Syne',sans-serif] text-white uppercase tracking-tight">
            Configure Your Website Scope
          </h2>
          <p className="text-xs text-gray-400 font-sans">
            Fill in your project vision below. Your brief will be compiled and sent directly to Rasool & CK on WhatsApp for instant confirmation.
          </p>
        </div>

        {/* Error Notification */}
        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/40 border border-red-500/30 text-xs font-mono text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleDispatchToWhatsapp} className="space-y-6 text-left">
          
          {/* STEP 1: Identity */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-[#CCFF00] uppercase tracking-wider">
              Step 1: Your Details
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-xs sm:text-sm focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1.5">
                  WhatsApp Contact Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98450 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-xs sm:text-sm focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="e.g. ramesh@business.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-xs sm:text-sm focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1.5">
                  Business Industry / Category
                </label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#141424] border border-white/10 text-white text-xs sm:text-sm focus:border-[#CCFF00] focus:outline-none transition-colors cursor-pointer"
                >
                  {businessCategories.map((cat, cIdx) => (
                    <option key={cIdx} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* STEP 2: Tier Selection */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <div className="text-xs font-mono font-bold text-[#CCFF00] uppercase tracking-wider">
              Step 2: Core System Package
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { id: 'start', label: 'MARZOFT START', sub: '3-5 Days // Single Page' },
                { id: 'pro', label: 'MARZOFT PRO', sub: '7-10 Days // Advanced' },
                { id: 'elite', label: 'MARZOFT ELITE', sub: 'Custom // Enterprise' },
                { id: 'wedding', label: 'ROYAL WEDDING', sub: 'Micro-Experience' },
                { id: 'birthday', label: 'CELESTIAL BDAY', sub: 'Micro-Experience' }
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => {
                    playFuturisticChime('toggle');
                    onTierChange(tier.id as TierType);
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedTier === tier.id
                      ? 'bg-[#a3e635]/15 border-[#a3e635] text-white shadow-[0_0_15px_rgba(163,230,53,0.3)]'
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className="text-xs font-bold font-mono">{tier.label}</div>
                  <div className="text-[10px] text-gray-400 font-sans">{tier.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 3: Features Add-ons */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="text-xs font-mono font-bold text-[#a3e635] uppercase tracking-wider">
              Step 3: Select Desired Features & Integrations
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {optionalFeatures.map((feat, fIdx) => (
                <label
                  key={fIdx}
                  onClick={() => handleFeatureToggle(feat)}
                  className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    features.includes(feat)
                      ? 'bg-[#22d3ee]/10 border-[#22d3ee]/50 text-white'
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                    features.includes(feat) ? 'bg-[#22d3ee] border-[#22d3ee] text-black' : 'border-white/20'
                  }`}>
                    {features.includes(feat) && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-xs font-sans">{feat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* STEP 4: Project Vision Notes */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="text-xs font-mono font-bold text-[#a3e635] uppercase tracking-wider">
              Step 4: Tell Us What Your Business Needs
            </div>

            <textarea
              rows={3}
              placeholder="Describe your current business, target audience, reference sites you like, or specific requirements..."
              value={projectNotes}
              onChange={(e) => setProjectNotes(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-xs sm:text-sm focus:border-[#a3e635] focus:outline-none transition-colors resize-none font-sans"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-white text-black font-black text-xs sm:text-sm font-['Syne',sans-serif] uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl hover:bg-[#a3e635] hover:scale-101 active:scale-98 transition-all disabled:opacity-50"
            >
              <MessageSquareCode className="w-5 h-5" />
              <span>
                {isSubmitting ? 'Compiling Project Brief...' : 'Send Brief Direct To WhatsApp &rarr;'}
              </span>
            </button>

            <div className="text-[11px] font-mono text-gray-400 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#a3e635]" />
              <span>Instant direct connection with Co-Founders Rasool & CK. No spam, ever.</span>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
