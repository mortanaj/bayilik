
import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, TrendingUp, Users, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ProfitCalculator: React.FC = () => {
  const { t } = useLanguage();
  
  const [clients, setClients] = useState(10);
  const [setupFee, setSetupFee] = useState(1000);
  const [monthlyRetainer, setMonthlyRetainer] = useState(497);
  
  const [totals, setTotals] = useState({
    oneTime: 0,
    monthly: 0,
    yearly: 0,
    grandTotal: 0
  });

  useEffect(() => {
    const oneTime = clients * setupFee;
    const monthly = clients * monthlyRetainer;
    const yearly = monthly * 12;
    const grandTotal = oneTime + yearly;

    setTotals({ oneTime, monthly, yearly, grandTotal });
  }, [clients, setupFee, monthlyRetainer]);

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-green-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
           <div className="inline-flex items-center gap-2 bg-green-900/30 border border-green-500/30 text-green-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-pulse">
             <Calculator className="w-4 h-4" />
             <span>{t.calculator.title}</span>
           </div>
           <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
             Kâr Potansiyelinizi <span className="text-green-400">Keşfedin</span>
           </h2>
           <p className="text-slate-400 max-w-2xl mx-auto text-lg">
             {t.calculator.subtitle}
           </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Controls */}
          <div className="flex-1 bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl flex flex-col justify-center space-y-10">
            
            {/* Client Slider */}
            <div>
               <div className="flex justify-between items-center mb-4">
                  <label className="flex items-center gap-2 text-white font-bold">
                     <Users className="w-5 h-5 text-blue-400" /> {t.calculator.clients}
                  </label>
                  <span className="text-2xl font-bold text-blue-400 bg-blue-900/20 px-3 py-1 rounded-lg border border-blue-500/30">
                     {clients}
                  </span>
               </div>
               <input 
                 type="range" 
                 min="1" 
                 max="100" 
                 value={clients}
                 onChange={(e) => setClients(parseInt(e.target.value))}
                 className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
               />
               <div className="flex justify-between text-xs text-slate-500 mt-2">
                 <span>1</span>
                 <span>50</span>
                 <span>100</span>
               </div>
            </div>

            {/* Setup Fee Slider */}
            <div>
               <div className="flex justify-between items-center mb-4">
                  <label className="flex items-center gap-2 text-white font-bold">
                     <Briefcase className="w-5 h-5 text-purple-400" /> {t.calculator.setupFee}
                  </label>
                  <span className="text-2xl font-bold text-purple-400 bg-purple-900/20 px-3 py-1 rounded-lg border border-purple-500/30">
                     ${setupFee}
                  </span>
               </div>
               <input 
                 type="range" 
                 min="0" 
                 max="5000" 
                 step="50"
                 value={setupFee}
                 onChange={(e) => setSetupFee(parseInt(e.target.value))}
                 className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
               />
               <div className="flex justify-between text-xs text-slate-500 mt-2">
                 <span>$0</span>
                 <span>$2.500</span>
                 <span>$5.000</span>
               </div>
            </div>

            {/* Monthly Retainer Slider */}
            <div>
               <div className="flex justify-between items-center mb-4">
                  <label className="flex items-center gap-2 text-white font-bold">
                     <DollarSign className="w-5 h-5 text-green-400" /> {t.calculator.retainer}
                  </label>
                  <span className="text-2xl font-bold text-green-400 bg-green-900/20 px-3 py-1 rounded-lg border border-green-500/30">
                     ${monthlyRetainer}
                  </span>
               </div>
               <input 
                 type="range" 
                 min="100" 
                 max="2000" 
                 step="10"
                 value={monthlyRetainer}
                 onChange={(e) => setMonthlyRetainer(parseInt(e.target.value))}
                 className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400 transition-all"
               />
               <div className="flex justify-between text-xs text-slate-500 mt-2">
                 <span>$100</span>
                 <span>$1.000</span>
                 <span>$2.000</span>
               </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl flex flex-col relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-green-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
             
             <div className="relative z-10 space-y-8 my-auto">
                
                <div className="grid grid-cols-2 gap-6">
                   <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
                      <div className="text-slate-400 text-sm mb-1">{t.calculator.results.oneTime}</div>
                      <div className="text-2xl font-bold text-purple-400">${totals.oneTime.toLocaleString()}</div>
                   </div>
                   <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
                      <div className="text-slate-400 text-sm mb-1">{t.calculator.results.monthly}</div>
                      <div className="text-2xl font-bold text-green-400">${totals.monthly.toLocaleString()}</div>
                   </div>
                </div>

                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                   <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                      <TrendingUp className="w-4 h-4" /> {t.calculator.results.yearly}
                   </div>
                   <div className="text-4xl font-black text-white">${totals.yearly.toLocaleString()}</div>
                </div>

                <div className="bg-green-600 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform cursor-default">
                   <div className="text-green-100 font-medium mb-1 text-sm">{t.calculator.results.total}</div>
                   <div className="text-5xl font-black text-white tracking-tight">${totals.grandTotal.toLocaleString()}</div>
                </div>

                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                  className="w-full bg-white hover:bg-slate-100 text-slate-900 py-4 rounded-xl font-bold text-lg shadow-xl transition-all"
                >
                  {t.calculator.cta}
                </button>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProfitCalculator;
