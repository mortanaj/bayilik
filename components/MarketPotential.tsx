
import React from 'react';
import { Calculator, TrendingUp, Users, Building2, ArrowRight, CheckCircle2, DollarSign, Trophy, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const MarketPotential: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 relative bg-slate-900/50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-900/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-start gap-16">
          
          {/* Left Content: The Pitch */}
          <div className="flex-1 sticky top-24">
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-pulse">
              <Trophy className="w-4 h-4" />
              <span>{t.market.badge}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {t.market.titleStart} <span className="text-green-400">$50.000</span> ile <span className="text-green-400">$100.000</span> {t.market.titleEnd}
            </h2>
            
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              {t.market.desc}
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                   <Users className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{t.market.card1Title}</h4>
                  <p className="text-slate-400 text-sm">
                    {t.market.card1Desc}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                   <Building2 className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{t.market.card2Title}</h4>
                  <p className="text-slate-400 text-sm">
                    {t.market.card2Desc}
                  </p>
                </div>
              </div>
            </div>

            <a href="https://mortanas.com/strategycall" className="inline-flex items-center gap-2 text-yellow-400 font-bold hover:text-yellow-300 transition-colors">
              {t.market.cta} <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Right Content: The Roadmap Ladder */}
          <div className="flex-1 w-full">
             <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-8 top-4 bottom-4 w-1 bg-slate-800 rounded-full z-0"></div>

                {/* Tier 1: Starter */}
                <div className="relative z-10 mb-8 pl-2">
                   <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 ml-10 hover:border-blue-500/50 transition-colors group">
                      <div className="absolute left-[-45px] top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 border-4 border-slate-800 rounded-full flex items-center justify-center z-10 shadow-xl group-hover:border-blue-500 transition-colors">
                         <span className="text-slate-500 font-bold text-xs group-hover:text-blue-400">1</span>
                      </div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white">{t.market.levels.l1.name}</h3>
                        <span className="bg-blue-900/30 text-blue-400 text-xs font-bold px-2 py-1 rounded uppercase">{t.market.levels.l1.period}</span>
                      </div>
                      <div className="flex items-baseline gap-2 mb-3">
                         <span className="text-3xl font-black text-white">$5.000</span>
                         <span className="text-slate-500">-</span>
                         <span className="text-3xl font-black text-white">$10.000</span>
                         <span className="text-slate-500 text-sm ml-1">/mo</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full mb-2">
                         <div className="bg-blue-500 h-full rounded-full w-[20%]"></div>
                      </div>
                      <p className="text-slate-400 text-xs">
                        {t.market.levels.l1.desc}
                      </p>
                   </div>
                </div>

                {/* Tier 2: Growth */}
                <div className="relative z-10 mb-8 pl-2">
                   <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 ml-10 hover:border-yellow-500/50 transition-colors group shadow-[0_0_30px_rgba(234,179,8,0.1)]">
                      <div className="absolute left-[-45px] top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 border-4 border-slate-800 rounded-full flex items-center justify-center z-10 shadow-xl group-hover:border-yellow-500 transition-colors">
                         <span className="text-slate-500 font-bold text-xs group-hover:text-yellow-400">2</span>
                      </div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white">{t.market.levels.l2.name}</h3>
                        <span className="bg-yellow-900/30 text-yellow-400 text-xs font-bold px-2 py-1 rounded uppercase">{t.market.levels.l2.period}</span>
                      </div>
                      <div className="flex items-baseline gap-2 mb-3">
                         <span className="text-3xl font-black text-yellow-400">$50.000</span>
                         <span className="text-slate-500 text-sm ml-1">/mo</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full mb-2">
                         <div className="bg-yellow-500 h-full rounded-full w-[60%]"></div>
                      </div>
                      <p className="text-slate-400 text-xs">
                        {t.market.levels.l2.desc}
                      </p>
                   </div>
                </div>

                {/* Tier 3: Scale */}
                <div className="relative z-10 pl-2">
                   <div className="bg-gradient-to-r from-green-900/40 to-slate-900 border border-green-500/30 rounded-2xl p-6 ml-10 hover:border-green-400 transition-colors group shadow-[0_0_40px_rgba(34,197,94,0.15)]">
                      <div className="absolute left-[-45px] top-1/2 -translate-y-1/2 w-10 h-10 bg-green-500 border-4 border-slate-900 rounded-full flex items-center justify-center z-10 shadow-xl animate-pulse">
                         <Target className="w-5 h-5 text-slate-900" />
                      </div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white">{t.market.levels.l3.name}</h3>
                        <span className="bg-green-900/30 text-green-400 text-xs font-bold px-2 py-1 rounded uppercase">{t.market.levels.l3.period}</span>
                      </div>
                      <div className="flex items-baseline gap-2 mb-3">
                         <span className="text-4xl font-black text-green-400">$100.000+</span>
                         <span className="text-slate-500 text-sm ml-1">/mo</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full mb-2">
                         <div className="bg-green-500 h-full rounded-full w-[95%]"></div>
                      </div>
                      <p className="text-slate-300 text-xs leading-relaxed">
                        {t.market.levels.l3.desc}
                      </p>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MarketPotential;
