import React, { useState, useId } from 'react';
import { Calculator, DollarSign, ArrowRight, Zap, TrendingUp, AlertOctagon } from 'lucide-react';
import { playFuturisticChime } from '../utils/audio';

interface RoiCalculatorProps {
  onOpenConfigurator: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenConfigurator }) => {
  const [inquiries, setInquiries] = useState<number>(150);
  const [dealValue, setDealValue] = useState<number>(2500);
  const inquiriesInputId = useId();
  const dealValueInputId = useId();

  // Calculations
  // Without website: ~6% conversion rate due to friction and no instant verification
  // With Marzoft website: ~22% conversion rate
  const withoutWebsiteDeals = Math.round(inquiries * 0.06);
  const withWebsiteDeals = Math.round(inquiries * 0.22);
  const additionalDealsPerMonth = Math.max(1, withWebsiteDeals - withoutWebsiteDeals);

  const monthlyLostRevenue = additionalDealsPerMonth * dealValue;
  const yearlyLostRevenue = monthlyLostRevenue * 12;

  const handleSliderChange = (setter: React.Dispatch<React.SetStateAction<number>>, val: number) => {
    setter(val);
    playFuturisticChime('toggle');
  };

  const getWhatsappCalculatorLink = () => {
    const text = encodeURIComponent(
      `Hi Marzoft Technologies! I ran your Website Loss Calculator for my business:\n` +
      `• Estimated Monthly Inquiries: ${inquiries}\n` +
      `• Average Order Value: ₹${dealValue.toLocaleString('en-IN')}\n` +
      `• Estimated Revenue Leaking: ₹${monthlyLostRevenue.toLocaleString('en-IN')}/mo\n` +
      `I want to stop losing sales and build our official Marzoft website!`
    );
    return `https://wa.me/917418873664?text=${text}`;
  };

  return (
    <section id="calculator" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090912] relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[11px] font-mono text-[#CCFF00] uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            // INTERACTIVE FINANCIAL AUDIT
          </div>
          <h2 className="text-3xl sm:text-5xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            How Much Money Are You <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-[#CCFF00]">
              Losing Every Month?
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            Adjust the sliders below to calculate the real revenue slipping through your fingers due to lack of a fast, verified website.
          </p>
        </div>

        {/* Interactive Calculator Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0e0e1a] border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Sliders Area */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Slider 1: Inquiries */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label htmlFor={inquiriesInputId} className="text-xs font-mono uppercase text-gray-300 tracking-wider">
                  Estimated Monthly Inquiries / Searches:
                </label>
                <span className="text-base font-bold font-mono text-[#CCFF00] bg-[#CCFF00]/10 px-3 py-1 rounded-lg border border-[#CCFF00]/20">
                  {inquiries.toLocaleString()} leads
                </span>
              </div>
              <input
                id={inquiriesInputId}
                type="range"
                min="20"
                max="1000"
                step="10"
                value={inquiries}
                onChange={(e) => handleSliderChange(setInquiries, Number(e.target.value))}
                className="w-full h-2 bg-[#1b1b2d] rounded-lg appearance-none cursor-pointer accent-[#CCFF00]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>20 leads</span>
                <span>500 leads</span>
                <span>1,000+ leads</span>
              </div>
            </div>

            {/* Slider 2: Average Deal Value */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label htmlFor={dealValueInputId} className="text-xs font-mono uppercase text-gray-300 tracking-wider">
                  Average Value Per Client / Order:
                </label>
                <span className="text-base font-bold font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-3 py-1 rounded-lg border border-[#00F0FF]/20">
                  ₹{dealValue.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                id={dealValueInputId}
                type="range"
                min="500"
                max="50000"
                step="500"
                value={dealValue}
                onChange={(e) => handleSliderChange(setDealValue, Number(e.target.value))}
                className="w-full h-2 bg-[#1b1b2d] rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>₹500 (Cafe / Small Retail)</span>
                <span>₹10,000 (Salon / Clinic)</span>
                <span>₹50,000+ (Real Estate / Luxury)</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-400 space-y-1 font-sans">
              <div className="flex items-center gap-2 text-gray-200 font-semibold">
                <Zap className="w-3.5 h-3.5 text-[#CCFF00]" />
                The Math: Frictionless vs. High Friction
              </div>
              <p className="text-[11px] leading-relaxed">
                Currently, ~94% of visitors bounce when forced to wait for DM replies or manual PDF menus. With Marzoft's 1-tap WhatsApp booking & verified trust, your closed deals increase by <span className="text-[#CCFF00] font-bold">+{additionalDealsPerMonth} deals/month</span>.
              </p>
            </div>

          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#181828] to-[#0c0c16] border border-red-500/20 text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-red-500 via-amber-400 to-[#CCFF00]" />
            
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-widest text-red-400 flex items-center justify-center gap-1.5">
                <AlertOctagon className="w-3.5 h-3.5" />
                Monthly Revenue Lost To Invisibility
              </div>
              <div className="text-3xl sm:text-4xl font-['Syne',sans-serif] font-black text-red-400 tracking-tight">
                ₹{monthlyLostRevenue.toLocaleString('en-IN')}
                <span className="text-xs text-gray-500 font-mono font-normal block">/ month</span>
              </div>
            </div>

            <div className="py-3 px-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">1-Year Lost Potential:</span>
              <span className="font-bold text-amber-300 text-sm">
                ₹{yearlyLostRevenue.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="space-y-2">
              <a
                href={getWhatsappCalculatorLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playFuturisticChime('success')}
                className="w-full py-3.5 px-4 rounded-xl bg-[#CCFF00] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white hover:scale-102 transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)]"
              >
                <span>Stop The Leak On WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  playFuturisticChime('click');
                  onOpenConfigurator();
                }}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-[11px] font-mono uppercase tracking-wider transition-colors"
              >
                Configure Custom Scope &rarr;
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
