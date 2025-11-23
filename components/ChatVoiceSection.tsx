
import React from 'react';
import { Bot, Mic, MessageSquare, Code2, DollarSign, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ChatVoiceSection: React.FC = () => {
  const { t } = useLanguage();

  const handleNavigate = () => {
    window.dispatchEvent(new CustomEvent('navigate-page', { detail: 'ai-agency' }));
  };

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Ambient Background - Updated to match page theme (darker, cleaner) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-900/10 via-slate-950 to-slate-950"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle glow inside the card */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
          
          <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
            
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-900/20 border border-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm font-bold">
                <Code2 className="w-4 h-4" />
                <span>{t.chatVoice.badge}</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Sohbet + Sesli</span> <br />
                AI Temsilcileri
              </h2>
              
              <p className="text-slate-400 text-lg leading-relaxed">
                {t.chatVoice.subtitle}
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
                  <DollarSign className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-bold text-white">%100 Gelir Sizin</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
                  <Bot className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-bold text-white">White-Label</span>
                </div>
              </div>

              <button 
                onClick={handleNavigate}
                className="mt-6 bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center lg:justify-start gap-2 shadow-lg shadow-white/10 mx-auto lg:mx-0 hover:scale-105"
              >
                {t.chatVoice.cta} <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 w-full max-w-md lg:max-w-none">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl blur-2xl opacity-20"></div>
                <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl grid grid-cols-2 gap-4">
                   {/* Chat Simulation */}
                   <div className="col-span-2 bg-slate-900 rounded-xl p-4 border border-slate-800">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center"><MessageSquare className="w-4 h-4 text-white" /></div>
                        <div className="h-2 w-24 bg-slate-800 rounded"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-8 w-3/4 bg-slate-800/50 rounded-lg rounded-tl-none"></div>
                        <div className="h-8 w-1/2 bg-blue-900/20 border border-blue-500/20 rounded-lg rounded-tr-none ml-auto"></div>
                      </div>
                   </div>
                   
                   {/* Voice Simulation */}
                   <div className="col-span-2 bg-slate-900 rounded-xl p-4 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center animate-pulse"><Mic className="w-5 h-5 text-white" /></div>
                         <div>
                            <div className="h-2 w-16 bg-slate-800 rounded mb-1"></div>
                            <div className="h-2 w-10 bg-slate-800 rounded opacity-50"></div>
                         </div>
                      </div>
                      <div className="flex gap-1 items-end h-6">
                         <div className="w-1 h-full bg-purple-500 rounded animate-music-bar"></div>
                         <div className="w-1 h-3/4 bg-purple-500 rounded animate-music-bar" style={{animationDelay: '0.1s'}}></div>
                         <div className="w-1 h-1/2 bg-purple-500 rounded animate-music-bar" style={{animationDelay: '0.2s'}}></div>
                         <div className="w-1 h-full bg-purple-500 rounded animate-music-bar" style={{animationDelay: '0.3s'}}></div>
                      </div>
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      <style>{`
        @keyframes music-bar {
          0%, 100% { height: 30%; }
          50% { height: 100%; }
        }
        .animate-music-bar {
          animation: music-bar 1s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default ChatVoiceSection;
