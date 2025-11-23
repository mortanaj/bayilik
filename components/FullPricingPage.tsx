
import React, { useState } from 'react';
import { Check, HelpCircle, Info, CreditCard, Star, ArrowLeft, Plus, MessageSquare, Mic, Database, Wallet, Rocket, Building, ShieldCheck, Headphones, Gift } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ProfitCalculator from './ProfitCalculator';

const FullPricingPage: React.FC = () => {
  const { t } = useLanguage();
  const [cycle, setCycle] = useState<'monthly' | 'quarterly' | 'semiannual' | 'yearly'>('monthly');

  const goHome = () => {
    window.dispatchEvent(new CustomEvent('navigate-page', { detail: 'home' }));
  };

  // Discounts logic
  const DISCOUNT_RATES = {
    monthly: 0,
    quarterly: 0.10, // 10% off
    semiannual: 0.15, // 15% off
    yearly: 0.20, // 20% off
  };

  const getDiscountedPrice = (basePrice: number) => {
    const discount = DISCOUNT_RATES[cycle];
    return Math.round(basePrice * (1 - discount));
  };

  const WHY_US_ICONS = [Wallet, ShieldCheck, Headphones, Rocket];

  return (
    <div className="pt-24 min-h-screen bg-slate-950 font-sans text-slate-200">
      <div className="container mx-auto px-4 md:px-6 pb-20">
        
        {/* Back Link */}
        <button onClick={goHome} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> {t.aiAgencyPage.back}
        </button>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.pricingPage.title}</h1>
          <p className="text-slate-400 text-lg">{t.pricingPage.subtitle}</p>
        </div>

        {/* Billing Cycle Toggles */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['monthly', 'quarterly', 'semiannual', 'yearly'] as const).map((c) => {
             const discountPercent = DISCOUNT_RATES[c] * 100;
             return (
               <button
                 key={c}
                 onClick={() => setCycle(c)}
                 className={`relative px-6 py-3 rounded-xl font-bold text-sm transition-all border flex flex-col items-center justify-center min-w-[100px] ${
                   cycle === c 
                   ? 'bg-primary-600 text-white border-primary-500 shadow-lg shadow-primary-600/20 transform scale-105 z-10' 
                   : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                 }`}
               >
                 <span>{t.pricingPage.cycles[c]}</span>
                 {discountPercent > 0 && (
                   <span className={`text-[10px] font-bold uppercase mt-1 px-2 py-0.5 rounded-full ${
                      cycle === c ? 'bg-white text-primary-700' : 'bg-green-500/20 text-green-400'
                   }`}>
                     %{discountPercent} İndirim
                   </span>
                 )}
               </button>
             )
          })}
        </div>

        {/* Bonus Banner */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-purple-900/50 border border-purple-500/50 rounded-2xl p-6 md:p-8 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-pulse"></div>
            <div className="relative z-10 flex flex-col items-center gap-4">
               <div className="inline-flex items-center gap-2 bg-purple-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce">
                 <Gift className="w-4 h-4" /> {t.pricingPage.bonus.badge}
               </div>
               <h3 className="text-2xl md:text-3xl font-bold text-white">
                 {t.pricingPage.bonus.title}
               </h3>
               <p className="text-purple-200 text-lg max-w-3xl mx-auto leading-relaxed">
                 {t.pricingPage.bonus.subtitle}
               </p>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          
          {/* AGENCY */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col shadow-xl hover:border-slate-600 transition-colors relative">
             {DISCOUNT_RATES[cycle] > 0 && (
                <div className="absolute top-4 right-4 bg-green-500/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/30">
                   %{DISCOUNT_RATES[cycle] * 100} İNDİRİM
                </div>
             )}
             <h3 className="text-xl font-bold text-white mb-4">{t.pricingPage.plans.agency.name}</h3>
             <div className="mb-6">
               <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">${getDiscountedPrice(t.pricingPage.plans.agency.price)}</span>
                  <span className="text-slate-500 text-sm"> /ay</span>
               </div>
               {DISCOUNT_RATES[cycle] > 0 && (
                  <span className="text-slate-500 text-sm line-through decoration-red-500 decoration-2">
                     ${t.pricingPage.plans.agency.price}/ay
                  </span>
               )}
             </div>
             <p className="text-sm text-slate-400 mb-8 h-10">{t.pricingPage.plans.agency.trial}</p>
             
             <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold transition-colors mb-8 border border-slate-700"
             >
               7 Gün Ücretsiz Başla
             </button>

             <ul className="space-y-4 flex-1">
                {t.pricingPage.plans.agency.features.map((feat: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className={`w-5 h-5 shrink-0 ${i === 0 ? 'text-purple-400 animate-pulse' : 'text-primary-500'}`} /> 
                    <span className={i === 0 ? 'text-purple-200 font-semibold' : ''}>{feat}</span>
                  </li>
                ))}
             </ul>
          </div>

          {/* SAAS (Highlighted) */}
          <div className="bg-slate-900 border-2 border-primary-500 rounded-3xl p-8 flex flex-col shadow-2xl shadow-primary-900/20 relative transform md:-translate-y-4">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-b-xl text-xs font-bold tracking-wider shadow-lg">
               EN POPÜLER
             </div>
             {DISCOUNT_RATES[cycle] > 0 && (
                <div className="absolute top-4 right-4 bg-green-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full border border-green-400 shadow-lg animate-pulse">
                   %{DISCOUNT_RATES[cycle] * 100} İNDİRİM
                </div>
             )}
             <h3 className="text-xl font-bold text-white mb-4 mt-4">{t.pricingPage.plans.saas.name}</h3>
             <div className="mb-6">
               <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">${getDiscountedPrice(t.pricingPage.plans.saas.price)}</span>
                  <span className="text-slate-500 text-sm"> /ay</span>
               </div>
               {DISCOUNT_RATES[cycle] > 0 && (
                  <span className="text-slate-500 text-sm line-through decoration-red-500 decoration-2">
                     ${t.pricingPage.plans.saas.price}/ay
                  </span>
               )}
             </div>
             <p className="text-sm text-slate-400 mb-8 h-10">{t.pricingPage.plans.saas.trial}</p>
             
             <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                className="w-full bg-primary-600 hover:bg-primary-500 text-white py-3 rounded-xl font-bold transition-colors mb-8 shadow-lg shadow-primary-600/30"
             >
               7 Gün Ücretsiz Başla
             </button>

             <ul className="space-y-4 flex-1">
                {t.pricingPage.plans.saas.features.map((feat: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className={`w-5 h-5 shrink-0 ${i === 0 ? 'text-purple-400 animate-pulse' : 'text-primary-400'}`} /> 
                    <span className={i === 0 ? 'text-purple-200 font-semibold' : ''}>{feat}</span>
                  </li>
                ))}
             </ul>
          </div>

          {/* ENTERPRISE */}
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-8 flex flex-col shadow-xl">
             <h3 className="text-xl font-bold text-white mb-4">{t.pricingPage.plans.enterprise.name}</h3>
             <div className="mb-6">
               <span className="text-3xl font-bold text-white">{t.pricingPage.plans.enterprise.priceLabel}</span>
             </div>
             <p className="text-sm text-slate-400 mb-8 h-10">İhtiyaçlarınıza göre ölçeklenir</p>
             
             <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                className="w-full bg-white text-slate-900 hover:bg-slate-200 py-3 rounded-xl font-bold transition-colors mb-8"
             >
               {t.pricingPage.plans.enterprise.cta}
             </button>

             <ul className="space-y-4 flex-1">
                {t.pricingPage.plans.enterprise.features.map((feat: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="w-5 h-5 text-white shrink-0" /> {feat}
                  </li>
                ))}
             </ul>
          </div>

        </div>

        {/* WHY US SECTION */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-4">{t.pricingPage.whyUs.title}</h2>
            <p className="text-slate-400">{t.pricingPage.whyUs.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {t.pricingPage.whyUs.items.map((item: any, idx: number) => {
               const IconComponent = WHY_US_ICONS[idx] || Check;
               return (
                 <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-primary-500/30 transition-colors text-center md:text-left">
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 mx-auto md:mx-0">
                      <IconComponent className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2 text-lg">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                 </div>
               )
             })}
          </div>
        </div>

        {/* Enterprise Partner Note */}
        <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-2xl p-8 mb-20 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
           <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 shadow-lg shrink-0">
              <Building className="w-10 h-10 text-purple-400" />
           </div>
           <div>
             <h3 className="text-xl font-bold text-white mb-2">{t.pricingPage.enterpriseNote.title}</h3>
             <p className="text-slate-300 leading-relaxed">
               {t.pricingPage.enterpriseNote.desc}
             </p>
           </div>
           <div className="md:ml-auto bg-purple-600 text-white px-6 py-2 rounded-lg font-bold transform rotate-3 shadow-lg shrink-0">
             %40 İNDİRİM
           </div>
        </div>

        {/* Add-ons Grid */}
        <div className="mb-20">
           <h2 className="text-2xl font-bold text-white mb-8 text-center">{t.pricingPage.addons.title}</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {t.pricingPage.addons.items.map((item: any, idx: number) => (
                <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center text-center hover:border-primary-500/30 transition-colors">
                   <Plus className="w-6 h-6 text-primary-500 mb-3" />
                   <h4 className="font-bold text-white mb-1">{item.name}</h4>
                   <p className="text-primary-400 font-mono">{item.price}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Usage Costs */}
        <div className="mb-20 max-w-5xl mx-auto">
           <div className="text-center mb-8">
             <h2 className="text-2xl font-bold text-white mb-2">{t.pricingPage.usage.title}</h2>
             <p className="text-slate-400">{t.pricingPage.usage.subtitle}</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
                 <div className="p-4 bg-slate-800 border-b border-slate-700 font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-400" /> {t.pricingPage.usage.chat}
                 </div>
                 <div className="p-6 space-y-4">
                    {t.pricingPage.usage.chatRates.map((rate: any, i: number) => (
                      <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-2 last:border-0 last:pb-0">
                        <span className="text-slate-300">{rate.model}</span>
                        <span className="text-white font-mono">{rate.cost}</span>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
                 <div className="p-4 bg-slate-800 border-b border-slate-700 font-bold text-white flex items-center gap-2">
                    <Mic className="w-4 h-4 text-purple-400" /> {t.pricingPage.usage.voice}
                 </div>
                 <div className="p-6 space-y-4">
                    {t.pricingPage.usage.voiceRates.map((rate: any, i: number) => (
                      <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-2 last:border-0 last:pb-0">
                        <span className="text-slate-300">{rate.model}</span>
                        <span className="text-white font-mono">{rate.cost}</span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Monetization Explanation */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 max-w-5xl mx-auto border border-slate-800 mb-20">
           <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1">
                 <div className="inline-flex items-center gap-2 text-green-400 font-bold mb-4 bg-green-900/20 px-3 py-1 rounded-full">
                    <Wallet className="w-4 h-4" /> Cüzdan Sistemi
                 </div>
                 <h2 className="text-3xl font-bold text-white mb-4">{t.pricingPage.monetization.title}</h2>
                 <p className="text-slate-400 leading-relaxed mb-6">
                   {t.pricingPage.monetization.desc}
                 </p>
                 <div className="space-y-4">
                    {t.pricingPage.monetization.methods.map((m: any, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                         <div className="w-6 h-6 rounded-full bg-green-900/30 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-green-500" />
                         </div>
                         <div>
                            <strong className="text-white block">{m.title}</strong>
                            <span className="text-slate-500 text-sm">{m.desc}</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="flex-1 w-full md:w-auto">
                 <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 relative">
                    <div className="absolute -top-3 -right-3 bg-green-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                       GELİRİNİZ
                    </div>
                    <div className="space-y-4">
                       <div className="flex justify-between items-center p-3 bg-slate-900 rounded-lg border border-slate-800">
                          <span className="text-xs text-slate-500">Müşteri Öder</span>
                          <span className="text-green-400 font-bold">$500.00</span>
                       </div>
                       <div className="flex justify-center text-slate-600">↓</div>
                       <div className="flex justify-between items-center p-3 bg-slate-900 rounded-lg border border-slate-800">
                          <span className="text-xs text-slate-500">Sistem Maliyeti</span>
                          <span className="text-slate-400 font-mono">-$12.40</span>
                       </div>
                       <div className="border-t border-slate-800 pt-4 mt-2">
                          <div className="flex justify-between items-center">
                             <span className="text-sm font-bold text-white">NET KÂR</span>
                             <span className="text-2xl font-bold text-white">$487.60</span>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

      </div>

      {/* Profit Calculator Section at bottom */}
      <ProfitCalculator />

    </div>
  );
};

export default FullPricingPage;
