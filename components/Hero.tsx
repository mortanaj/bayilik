
import React from 'react';
import { ArrowRight, Server, Zap, MessageSquare, Globe, Unlock, AlertTriangle, ShieldCheck, Users, Cpu, Code2, CheckCircle2, CreditCard, Clock, Layout, Smartphone, Wallet, PlayCircle, Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const openModal = () => window.dispatchEvent(new CustomEvent('open-strategy-modal'));

  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Red Glow Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* LIVE ACTIVITY BADGE */}
          <div className="flex justify-center mb-8">
             <div className="bg-slate-900/90 border border-red-500/30 rounded-full px-4 py-1.5 flex items-center gap-3 shadow-lg shadow-red-900/20 backdrop-blur-md animate-fade-in">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
                <span className="text-slate-300 text-xs font-bold flex items-center gap-1 tracking-wide">
                   <Users className="w-3 h-3 text-red-400" /> 142 Kişi şu an bu fırsatı inceliyor
                </span>
             </div>
          </div>

          {/* MAIN HEADLINE - SMALLER & IMPACTFUL */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight drop-shadow-2xl">
            <span className="text-slate-500 line-through decoration-red-500/70 decoration-4 opacity-80">
              Geleneksel Ajansçılık Öldü.
            </span> 
            <br/>
            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              AI İmparatorluğunu <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Bedava Kurun</span>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
            {t.hero.subtitle}
          </p>

          {/* NEW FEATURE GRID - "DOLU DOLU" SECTION */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10">
             {/* Item 1 */}
             <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-red-500/50 p-4 rounded-xl flex flex-col items-center transition-all group hover:-translate-y-1 shadow-lg">
                <div className="bg-red-900/20 p-2 rounded-lg mb-2 group-hover:scale-110 transition-transform">
                   <Clock className="w-5 h-5 text-red-500" />
                </div>
                <span className="text-white font-bold text-sm">60 Saniyede Kurulum</span>
                <span className="text-slate-500 text-xs">Teknik bilgi gerekmez</span>
             </div>

             {/* Item 2 */}
             <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-blue-500/50 p-4 rounded-xl flex flex-col items-center transition-all group hover:-translate-y-1 shadow-lg">
                <div className="bg-blue-900/20 p-2 rounded-lg mb-2 group-hover:scale-110 transition-transform">
                   <CreditCard className="w-5 h-5 text-blue-500" />
                </div>
                <span className="text-white font-bold text-sm">Kredi Kartı Yok</span>
                <span className="text-slate-500 text-xs">Tamamen risksiz başla</span>
             </div>

             {/* Item 3 */}
             <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-green-500/50 p-4 rounded-xl flex flex-col items-center transition-all group hover:-translate-y-1 shadow-lg">
                <div className="bg-green-900/20 p-2 rounded-lg mb-2 group-hover:scale-110 transition-transform">
                   <Wallet className="w-5 h-5 text-green-500" />
                </div>
                <span className="text-white font-bold text-sm">%100 Kâr Senin</span>
                <span className="text-slate-500 text-xs">Komisyon almıyoruz</span>
             </div>

             {/* Item 4 */}
             <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-purple-500/50 p-4 rounded-xl flex flex-col items-center transition-all group hover:-translate-y-1 shadow-lg">
                <div className="bg-purple-900/20 p-2 rounded-lg mb-2 group-hover:scale-110 transition-transform">
                   <Layout className="w-5 h-5 text-purple-500" />
                </div>
                <span className="text-white font-bold text-sm">Hazır Şablonlar</span>
                <span className="text-slate-500 text-xs">Emlak, Klinik, Otel...</span>
             </div>
          </div>

          {/* URGENCY BAR */}
          <div className="max-w-lg mx-auto mb-10 bg-slate-900 border border-red-900/30 rounded-xl p-5 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <div className="flex justify-between items-center text-xs font-bold uppercase mb-3">
                 <span className="text-slate-400 flex items-center gap-1.5">
                   <Server className="w-3.5 h-3.5" /> Türkiye Sunucu Kapasitesi
                 </span>
                 <span className="text-red-500 animate-pulse flex items-center gap-1">
                   <AlertTriangle className="w-3 h-3" /> %94 KRİTİK
                 </span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700 mb-2">
                 <div className="h-full bg-gradient-to-r from-red-600 to-red-500 w-[94%] rounded-full shadow-[0_0_15px_rgba(239,68,68,0.6)] relative">
                    <div className="absolute inset-0 bg-white/30 animate-[shimmer_1.5s_infinite] transform -skew-x-12"></div>
                 </div>
              </div>
              <p className="text-[10px] text-slate-500 text-left flex items-center gap-1">
                <Users className="w-3 h-3 text-slate-400" /> 
                Şu anda <span className="text-white font-bold">142 kişi</span> başvuru formunu görüntülüyor. Son 3 yer.
              </p>
          </div>

          {/* CTA BUTTONS */}
          <div className="flex flex-col items-center mb-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto mb-6">
              <div className="relative group w-full sm:w-auto">
                 <div className="absolute -top-4 -right-2 bg-white text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full animate-bounce z-20 border border-slate-200 shadow-lg">
                   🔥 ÜCRETSİZ KURULUM
                 </div>
                 <button 
                  onClick={openModal}
                  className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:shadow-[0_0_50px_rgba(239,68,68,0.6)] relative z-10 w-full sm:w-auto transform hover:scale-105 ring-2 ring-red-500/50 ring-offset-2 ring-offset-slate-900"
                >
                  Hemen Başla <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              
              <a 
                href="#how-it-works"
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center hover:scale-105 gap-2 w-full sm:w-auto group"
              >
                <PlayCircle className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" /> {t.hero.model}
              </a>
            </div>
            
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium animate-fade-in">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              {t.hero.guarantee}
            </div>
          </div>

          {/* INTEGRATION STRIP */}
          <div className="pt-8 border-t border-slate-800/50 flex flex-col items-center animate-fade-in opacity-80 hover:opacity-100 transition-opacity">
             <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-4">En Popüler Platformlarla Tam Entegre</p>
             <div className="flex flex-wrap justify-center gap-6 md:gap-10 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                   <Smartphone className="w-5 h-5 text-green-500" /> WhatsApp
                </div>
                <div className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                   <Instagram className="w-5 h-5 text-pink-500" /> Instagram
                </div>
                <div className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                   <Globe className="w-5 h-5 text-blue-500" /> Web Siteleri
                </div>
                <div className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                   <Cpu className="w-5 h-5 text-orange-500" /> GPT-4o
                </div>
             </div>
          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
