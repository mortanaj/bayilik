
import React from 'react';
import { ArrowLeft, CheckCircle, Briefcase, DollarSign, Shield, Users, Crown, MessageSquare, Mic, Globe, LayoutDashboard, Plug, Award, CreditCard, Layers } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import CaseStudies from './CaseStudies';
import WhiteLabelPreview from './WhiteLabelPreview';
import ChaosToOrder from './ChaosToOrder';

const AiAgencyPage: React.FC = () => {
  const { t } = useLanguage();

  const goHome = () => {
    window.dispatchEvent(new CustomEvent('navigate-page', { detail: 'home' }));
  };

  return (
    <div className="pt-24 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-6 py-12">
        
        {/* Back Button */}
        <button onClick={goHome} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> {t.aiAgencyPage.back}
        </button>

        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
           <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 mb-6 shadow-2xl shadow-purple-900/50">
             <Crown className="w-8 h-8 text-white" />
           </div>
           <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
             {t.aiAgencyPage.title} <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
               {t.aiAgencyPage.titleHighlight}
             </span>
           </h1>
           <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
             {t.aiAgencyPage.subtitle}
           </p>
        </div>

        {/* Features Grid (Existing) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
           {/* Card 1 */}
           <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-800 hover:border-blue-500/30 transition-all hover:bg-slate-900/80 shadow-lg">
              <div className="w-12 h-12 bg-blue-900/20 rounded-xl flex items-center justify-center mb-6">
                 <Users className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t.aiAgencyPage.features[0].title}</h3>
              <p className="text-slate-400 leading-relaxed">{t.aiAgencyPage.features[0].desc}</p>
           </div>

           {/* Card 2 */}
           <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-800 hover:border-green-500/30 transition-all hover:bg-slate-900/80 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-900/10 rounded-full -mr-10 -mt-10"></div>
              <div className="w-12 h-12 bg-green-900/20 rounded-xl flex items-center justify-center mb-6">
                 <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t.aiAgencyPage.features[1].title}</h3>
              <p className="text-slate-400 leading-relaxed">{t.aiAgencyPage.features[1].desc}</p>
           </div>

           {/* Card 3 */}
           <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-800 hover:border-purple-500/30 transition-all hover:bg-slate-900/80 shadow-lg">
              <div className="w-12 h-12 bg-purple-900/20 rounded-xl flex items-center justify-center mb-6">
                 <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t.aiAgencyPage.features[2].title}</h3>
              <p className="text-slate-400 leading-relaxed">{t.aiAgencyPage.features[2].desc}</p>
           </div>
        </div>

        {/* SOLUTIONS BREAKDOWN */}
        <div className="mb-24">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-white mb-4">{t.aiAgencyPage.solutions.title}</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">{t.aiAgencyPage.solutions.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
             {/* Chat Agents */}
             <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-1 rounded-3xl shadow-2xl">
                <div className="bg-slate-950/80 backdrop-blur-md rounded-[22px] h-full p-8 border border-slate-800 hover:border-primary-500/50 transition-colors relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary-500/20 transition-colors"></div>
                   <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 shadow-lg">
                      <MessageSquare className="w-7 h-7 text-primary-400" />
                   </div>
                   <h3 className="text-2xl font-bold text-white mb-3">{t.aiAgencyPage.solutions.chat.title}</h3>
                   <p className="text-slate-400 mb-6 text-sm h-10">{t.aiAgencyPage.solutions.chat.desc}</p>
                   
                   <ul className="space-y-3 mb-8">
                      {t.aiAgencyPage.solutions.chat.features.map((feat: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                           <CheckCircle className="w-5 h-5 text-primary-500 shrink-0" /> {feat}
                        </li>
                      ))}
                   </ul>
                   
                   <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                      <div className="text-xs text-slate-500 uppercase font-bold mb-2">Her Yere Dağıtın</div>
                      <div className="flex flex-wrap gap-2">
                         {t.aiAgencyPage.solutions.chat.channels.split(', ').map((ch: string, idx: number) => (
                            <span key={idx} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded border border-slate-700">{ch}</span>
                         ))}
                      </div>
                   </div>
                </div>
             </div>

             {/* Voice Agents */}
             <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-1 rounded-3xl shadow-2xl">
                <div className="bg-slate-950/80 backdrop-blur-md rounded-[22px] h-full p-8 border border-slate-800 hover:border-purple-500/50 transition-colors relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-colors"></div>
                   <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 shadow-lg">
                      <Mic className="w-7 h-7 text-purple-400" />
                   </div>
                   <h3 className="text-2xl font-bold text-white mb-3">{t.aiAgencyPage.solutions.voice.title}</h3>
                   <p className="text-slate-400 mb-6 text-sm h-10">{t.aiAgencyPage.solutions.voice.desc}</p>
                   
                   <ul className="space-y-3 mb-8">
                      {t.aiAgencyPage.solutions.voice.features.map((feat: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                           <CheckCircle className="w-5 h-5 text-purple-500 shrink-0" /> {feat}
                        </li>
                      ))}
                   </ul>

                   <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                      <div className="text-xs text-slate-500 uppercase font-bold mb-2">Çağrı Yönetimi</div>
                      <div className="flex flex-wrap gap-2">
                         {t.aiAgencyPage.solutions.voice.channels.split(', ').map((ch: string, idx: number) => (
                            <span key={idx} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded border border-slate-700">{ch}</span>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* WHITE LABEL INTERACTIVE PREVIEW */}
        <WhiteLabelPreview />

        {/* CHAOS TO ORDER COMPARISON */}
        <div className="my-20">
          <ChaosToOrder />
        </div>

        {/* SCALING GRID */}
        <div className="mb-24">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-white mb-4">{t.aiAgencyPage.scaling.title}</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">{t.aiAgencyPage.scaling.subtitle}</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {[
                 { icon: Globe, color: "text-blue-400", bg: "bg-blue-900/20" },
                 { icon: LayoutDashboard, color: "text-purple-400", bg: "bg-purple-900/20" },
                 { icon: Plug, color: "text-green-400", bg: "bg-green-900/20" },
                 { icon: Award, color: "text-yellow-400", bg: "bg-yellow-900/20" },
                 { icon: CreditCard, color: "text-red-400", bg: "bg-red-900/20" },
                 { icon: Layers, color: "text-pink-400", bg: "bg-pink-900/20" },
              ].map((style, idx) => (
                <div key={idx} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl hover:border-slate-600 transition-colors group flex flex-col">
                   <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${style.bg}`}>
                         <style.icon className={`w-6 h-6 ${style.color}`} />
                      </div>
                      <h3 className="text-lg font-bold text-white leading-tight">
                        {t.aiAgencyPage.scaling.items[idx].title}
                      </h3>
                   </div>
                   <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                      {t.aiAgencyPage.scaling.items[idx].desc}
                   </p>
                   <div className="bg-slate-950 rounded-xl p-4 border-l-2 border-slate-700 mt-auto">
                      <p className="text-xs text-slate-500 italic">
                         "{t.aiAgencyPage.scaling.items[idx].impact}"
                      </p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* HOW IT WORKS (ZIG ZAG) */}
        <div className="mb-20">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white mb-4">{t.aiAgencyPage.howItWorks.title}</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">{t.aiAgencyPage.howItWorks.subtitle}</p>
           </div>

           <div className="space-y-24 max-w-6xl mx-auto">
              {t.aiAgencyPage.howItWorks.steps.map((step: any, index: number) => (
                 <div key={index} className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex-1">
                       <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 text-white font-bold mb-6 shadow-lg border border-slate-700">
                          {index + 1}
                       </div>
                       <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{step.title}</h3>
                       <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
                    </div>
                    <div className="flex-1 w-full">
                       <div className="relative group rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
                          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>
                          <img 
                             src={step.img} 
                             alt={step.title} 
                             className="relative w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" 
                          />
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* Comparison / Why Us (Existing) */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-3xl border border-slate-800 overflow-hidden max-w-5xl mx-auto mb-20">
           <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 border-b md:border-b-0 md:border-r border-slate-800">
                 <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                   <Briefcase className="w-6 h-6 text-slate-500" /> Diğer Platformlar
                 </h3>
                 <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-slate-500">
                      <span className="text-red-500 font-bold">✗</span> %20-%40 Gelir Paylaşımı
                    </li>
                    <li className="flex items-start gap-3 text-slate-500">
                      <span className="text-red-500 font-bold">✗</span> "Powered by X" Logoları
                    </li>
                    <li className="flex items-start gap-3 text-slate-500">
                      <span className="text-red-500 font-bold">✗</span> Müşteri Başına Ekstra Lisans
                    </li>
                    <li className="flex items-start gap-3 text-slate-500">
                      <span className="text-red-500 font-bold">✗</span> Karmaşık Kodlama Gerektirir
                    </li>
                 </ul>
              </div>
              <div className="p-10 bg-slate-800/30">
                 <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                   <Crown className="w-6 h-6 text-yellow-500" /> Mortanas AI
                 </h3>
                 <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-white">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" /> %0 Komisyon. Para Sizin.
                    </li>
                    <li className="flex items-start gap-3 text-white">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" /> %100 Sizin Markanız.
                    </li>
                    <li className="flex items-start gap-3 text-white">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" /> Sınırsız Müşteri Ekleme.
                    </li>
                    <li className="flex items-start gap-3 text-white">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" /> No-Code / Sürükle Bırak.
                    </li>
                 </ul>
              </div>
           </div>
        </div>

      </div>

      {/* CASE STUDIES SECTION */}
      <CaseStudies />

      <div className="container mx-auto px-4 md:px-6 pb-20 mt-12">
        {/* CTA */}
        <div className="text-center">
           <button 
             onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
             className="bg-white text-slate-900 px-10 py-5 rounded-xl font-bold text-xl hover:bg-slate-200 transition-all shadow-2xl shadow-white/10 hover:scale-105"
           >
             Ajans Başvurusunu Tamamla
           </button>
           <p className="mt-4 text-slate-500 text-sm">Kontenjanlar dolmadan yerinizi ayırtın.</p>
        </div>
      </div>
    </div>
  );
};

export default AiAgencyPage;
