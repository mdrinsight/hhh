import React, { useState, useEffect } from 'react';
import { MessageSquareCode, Play, RotateCcw, CheckCheck, Sparkles, Smile, ArrowRight } from 'lucide-react';
import { CHAT_SCENARIOS } from '../data/marzoftData';
import { playFuturisticChime } from '../utils/audio';

interface ChatSimulatorProps {
  onOpenConfigurator: () => void;
}

export const ClientChatSimulator: React.FC<ChatSimulatorProps> = ({ onOpenConfigurator }) => {
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [visibleMessageCount, setVisibleMessageCount] = useState(2);
  const [isTyping, setIsTyping] = useState(false);

  const scenario = CHAT_SCENARIOS[activeScenarioIndex];

  // Reset chat when switching scenarios
  const handleSelectScenario = (index: number) => {
    setActiveScenarioIndex(index);
    setVisibleMessageCount(2);
    setIsTyping(false);
    playFuturisticChime('click');
  };

  const handleNextMessage = () => {
    if (visibleMessageCount < scenario.messages.length) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setVisibleMessageCount((prev) => prev + 1);
        playFuturisticChime('toggle');
      }, 700);
    }
  };

  const handleRestartChat = () => {
    setVisibleMessageCount(1);
    setIsTyping(false);
    playFuturisticChime('click');
  };

  return (
    <section id="chat-simulator" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050508] relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[11px] font-mono text-[#8B5CF6] uppercase tracking-widest">
            <Smile className="w-3.5 h-3.5" />
            // UNFILTERED CLIENT CONFESSIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-['Syne',sans-serif] font-black uppercase text-white tracking-tight">
            Funny Chats. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#00F0FF] to-[#CCFF00]">
              Serious Realities.
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 font-sans">
            Real WhatsApp arguments we have had with business owners before they realized they were leaving lakhs of rupees on the table.
          </p>
        </div>

        {/* Interactive Scenario Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
          {CHAT_SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectScenario(idx)}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                activeScenarioIndex === idx
                  ? 'bg-[#18182c] border-[#8B5CF6] shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                  : 'bg-[#0b0b14] border-white/5 hover:border-white/20 text-gray-400'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{item.clientAvatar}</span>
                <span className="text-[10px] font-mono text-gray-500 uppercase">{item.category}</span>
              </div>
              <div className="text-xs font-bold text-white font-['Syne',sans-serif] line-clamp-1">
                {item.title}
              </div>
            </button>
          ))}
        </div>

        {/* WhatsApp Mobile Device Mockup */}
        <div className="max-w-xl mx-auto rounded-[36px] bg-[#0b0b12] border-4 border-[#1f1f2e] shadow-[0_25px_70px_rgba(0,0,0,0.8)] overflow-hidden">
          
          {/* WhatsApp Header Bar */}
          <div className="px-5 py-4 bg-[#12121f] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#CCFF00] to-[#00F0FF] flex items-center justify-center text-xl shadow-md">
                {scenario.clientAvatar}
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{scenario.clientName}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]"></span>
                </div>
                <div className="text-[10px] font-mono text-[#25D366]">
                  {isTyping ? 'Marzoft is typing response...' : 'Online & in denial'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRestartChat}
              title="Restart Chat"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages Body - Artistic Flair styling */}
          <div className="p-6 space-y-5 min-h-[380px] max-h-[460px] overflow-y-auto bg-black/80 dot-matrix-bg flex flex-col justify-center">
            <div className="text-center my-1">
              <span className="text-[9px] font-mono uppercase bg-white/5 text-white/50 px-3 py-1 rounded-sm border border-white/10">
                SCENARIO: {scenario.subtitle}
              </span>
            </div>

            {scenario.messages.slice(0, visibleMessageCount).map((msg, mIdx) => {
              const isClient = msg.sender === 'client';
              return (
                <div
                  key={mIdx}
                  className={`w-full flex flex-col ${isClient ? 'items-start' : 'items-end'} animate-in fade-in duration-300`}
                >
                  <div
                    className={`max-w-[85%] p-4 transition-all ${
                      isClient
                        ? 'self-start bg-white/5 rounded-2xl rounded-bl-none border border-white/10 text-white/80'
                        : msg.isPunchline
                        ? 'self-end bg-lime-500/20 rounded-2xl rounded-br-none border border-lime-500/30 text-lime-100'
                        : 'self-end bg-cyan-500/20 rounded-2xl rounded-br-none border border-cyan-500/30 text-cyan-100'
                    }`}
                  >
                    <p className={`text-xs sm:text-sm leading-relaxed ${isClient ? 'font-serif italic' : 'font-sans font-medium'}`}>
                      {isClient ? `"${msg.text}"` : msg.text}
                    </p>
                    <div className={`flex items-center gap-1 mt-2 text-[9px] font-mono ${
                      isClient ? 'text-white/40 justify-start' : msg.isPunchline ? 'text-lime-300/60 justify-end' : 'text-cyan-300/60 justify-end'
                    }`}>
                      <span>{msg.time}</span>
                      {!isClient && <CheckCheck className="w-3 h-3 text-[#a3e635]" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="self-end flex items-center gap-1.5 p-3 rounded-2xl rounded-br-none bg-cyan-500/20 w-16 border border-cyan-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            )}
          </div>

          {/* Chat Control Footer */}
          <div className="p-4 bg-[#12121f] border-t border-white/10 flex items-center justify-between gap-3">
            {visibleMessageCount < scenario.messages.length ? (
              <button
                type="button"
                onClick={handleNextMessage}
                disabled={isTyping}
                className="w-full py-4 bg-white text-black font-black text-xs font-mono uppercase tracking-[0.15em] flex items-center justify-center gap-2 hover:bg-[#a3e635] transition-all shadow-md active:scale-98"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>Next Exchange ({visibleMessageCount}/{scenario.messages.length}) &rarr;</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playFuturisticChime('success');
                  onOpenConfigurator();
                }}
                className="w-full py-4 bg-[#a3e635] text-black font-black text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 hover:bg-white transition-all shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                <span>Don't Be In Denial &bull; Initiate Website</span>
              </button>
            )}
          </div>

        </div>

        {/* Serious Takeaway Note */}
        <div className="max-w-xl mx-auto mt-6 p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
          <span className="text-[10px] font-mono text-[#CCFF00] uppercase font-bold block mb-1">
            💡 CORE BUSINESS TAKEAWAY:
          </span>
          <p className="text-xs text-gray-300 italic font-sans leading-relaxed">
            "{scenario.takeaway}"
          </p>
        </div>

      </div>
    </section>
  );
};
