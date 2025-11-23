
import React from 'react';
import { GraduationCap, UserCheck, Handshake, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const EntrepreneurSupport: React.FC = () => {
  const { t } = useLanguage();
  const { entrepreneur } = t;

  const icons = [UserCheck, GraduationCap, Handshake];

  return (
    <section className="py-24 relative bg-slate-900 overflow-hidden border-b border-slate-800/50">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f110_1px,transparent_1px),linear-gradient(to_bottom,#6366f110_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-pulse">
              <Sparkles className="w-4 h-4" />
              <span>{entrepreneur.badge}</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {entrepreneur.title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400">
                {entrepreneur.titleHighlight}
              </span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              {entrepreneur.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
               <button 
                 onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                 className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 hover:scale-105"
               >
                 {entrepreneur.cta} <ArrowRight className="w-5 h-5" />
               </button>
               <p className="text-xs text-slate-500 italic mt-2 sm:mt-0 sm:ml-2">{entrepreneur.note}</p>
            </div>
          </div>

          {/* Right Content: Cards Stack */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
             <div className="grid gap-4 relative">
                {entrepreneur.cards.map((card: any, idx: number) => {
                   const Icon = icons[idx];
                   return (
                     <div 
                       key={idx} 
                       className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-6 rounded-2xl hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-300 group flex items-start gap-5 transform hover:-translate-y-1 hover:shadow-xl shadow-indigo-900/5"
                     >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          idx === 0 ? 'bg-blue-500/20 text-blue-400' : 
                          idx === 1 ? 'bg-pink-500/20 text-pink-400' : 
                          'bg-indigo-500/20 text-indigo-400'
                        }`}>
                           <Icon className="w-6 h-6" />
                        </div>
                        <div>
                           <h3 className="text-white font-bold text-lg mb-2 group-hover:text-indigo-300 transition-colors">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">
                             {card.desc}
                           </p>
                        </div>
                     </div>
                   )
                })}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EntrepreneurSupport;
