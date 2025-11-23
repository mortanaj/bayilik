
import React, { useState } from 'react';
import { Mic, Phone, Activity, Clock, PhoneForwarded, ArrowRight, Play, Pause, Star, Shield, PenTool, UserCheck, Settings, Wallet, CheckCircle2, MapPin, TrendingUp, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import VoiceLibrary from './VoiceLibrary';

const VoiceChatbotPage: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'inbound' | 'outbound'>('inbound');
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="pt-24 min-h-screen bg-slate-950 font-sans text-slate-200">
      
      {/* HERO SECTION WITH SIMULATION */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-900/10 rounded-full blur-[120px]"></div>
           <div className="absolute w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12">
             <div className="inline-flex items-center gap-2 bg-purple-900/20 border border-purple-500/30 text-purple-300 px-5 py-2 rounded-full text-xs md:text-sm font-bold mb-6 animate-fade-in backdrop-blur-sm">
                <Mic className="w-4 h-4" />
                <span>{t.voiceBotPage.badge}</span>
             </div>

             <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                {t.voiceBotPage.title} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
                   {t.voiceBotPage.titleHighlight}
                </span>
             </h1>

             <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
                {t.voiceBotPage.subtitle}
             </p>

             <div className="flex justify-center mb-16">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] flex items-center gap-3 group"
                >
                  {t.voiceBotPage.cta} <Phone className={`w-5 h-5 ${isPlaying ? 'animate-pulse text-green-600' : ''}`} />
                </button>
             </div>
          </div>

          {/* CALL SIMULATION CARD */}
          <div className="max-w-2xl mx-auto relative">
             {/* Main Phone Card */}
             <div className="bg-slate-950 border border-slate-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-purple-900/20 relative z-10 overflow-hidden text-center">
                {/* Glow Effect inside card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl"></div>
                
                {/* Avatar / Mic */}
                <div className="relative w-32 h-32 mx-auto mb-8 flex items-center justify-center">
                   <div className={`absolute inset-0 bg-purple-600 rounded-full opacity-20 ${isPlaying ? 'animate-ping' : ''}`}></div>
                   <div className="absolute inset-0 bg-purple-600 rounded-full opacity-10 animate-pulse delay-75"></div>
                   <div className="relative w-full h-full bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center shadow-2xl shadow-purple-600/50 border-4 border-slate-900">
                      <Mic className="w-14 h-14 text-white" />
                   </div>
                </div>

                {/* Call Info */}
                <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">Mortanas AI Asistan</h3>
                <div className="text-purple-300 font-mono text-sm md:text-base tracking-wider mb-10 flex items-center justify-center gap-2">
                   {isPlaying ? '00:42 • Bağlandı' : '00:00 • Arıyor...'}
                </div>

                {/* Audio Waveform Visualizer */}
                <div className="flex items-center justify-center gap-1.5 h-12">
                   {[...Array(20)].map((_, i) => (
                      <div 
                        key={i}
                        className={`w-1.5 bg-gradient-to-t from-purple-600 to-purple-400 rounded-full ${isPlaying ? 'animate-music-bar' : 'h-2'}`}
                        style={{
                          animationDuration: `${0.5 + Math.random() * 0.5}s`,
                          animationDelay: `${Math.random() * 0.5}s`,
                          height: isPlaying ? '40%' : '10%'
                        }}
                      ></div>
                   ))}
                </div>
             </div>

             {/* Social Proof Toast (Bottom Left of Hero) */}
             <div className="absolute -bottom-6 -left-6 md:-left-24 z-20 max-w-xs w-full hidden md:block">
                <div className="bg-slate-800 border border-slate-700 shadow-2xl shadow-black/50 rounded-xl p-4 flex items-start gap-3 relative overflow-hidden backdrop-blur-md animate-fade-in-up">
                  <div className="absolute top-0 left-0 w-1 h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                  
                  <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center shrink-0 border border-slate-600">
                    <div className="w-full h-full rounded-full bg-slate-600 flex items-center justify-center font-bold text-xs text-slate-300">DA</div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white text-sm">Dijital Ajans</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-0.5 bg-slate-900 px-1.5 py-0.5 rounded">
                        <MapPin className="w-2.5 h-2.5" /> Ankara
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-tight mb-1">
                      Sunucu kurulumunu tamamladı
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-green-400 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      5 dakika önce
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* REVENUE VALUE PROP & FOMO SECTION */}
      <section className="py-16 bg-slate-900 border-y border-slate-800 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
         
         <div className="container mx-auto px-4 md:px-6 relative z-10">
             <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-3xl p-8 md:p-12 border border-purple-500/20 relative overflow-hidden group shadow-2xl">
                {/* Background Patterns */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50"></div>
                
                <div className="flex flex-col lg:flex-row items-center gap-10">
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-bold mb-6 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                           <AlertTriangle className="w-4 h-4" />
                           {t.voiceBotPage.valueProp.tag}
                        </div>
                        
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                           {t.voiceBotPage.valueProp.title} <br className="hidden md:block" />
                           <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                              {t.voiceBotPage.valueProp.titleHighlight}
                           </span>
                        </h2>
                        
                        <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
                           {t.voiceBotPage.valueProp.desc}
                        </p>
                        
                        <div className="flex flex-wrap gap-4">
                             <div className="flex items-center gap-2 text-sm text-white font-semibold bg-slate-950/50 px-4 py-2 rounded-lg border border-slate-700/50">
                                <Activity className="w-4 h-4 text-green-400" /> Sınırsız Çağrı
                             </div>
                             <div className="flex items-center gap-2 text-sm text-white font-semibold bg-slate-950/50 px-4 py-2 rounded-lg border border-slate-700/50">
                                <Clock className="w-4 h-4 text-purple-400" /> 7/24 Aktif
                             </div>
                             <div className="flex items-center gap-2 text-sm text-white font-semibold bg-slate-950/50 px-4 py-2 rounded-lg border border-slate-700/50">
                                <TrendingUp className="w-4 h-4 text-blue-400" /> Yüksek Dönüşüm
                             </div>
                        </div>
                    </div>
                    
                    <div className="w-full lg:w-auto flex flex-col items-center justify-center">
                         <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl w-full max-w-sm text-center relative">
                            <div className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 rounded-full animate-ping"></div>
                            <div className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 rounded-full border-2 border-slate-900"></div>
                            
                            <h3 className="text-white font-bold text-xl mb-2">Sesli Asistan Kurulumu</h3>
                            <div className="text-4xl font-black text-white mb-1">BEDAVA</div>
                            <p className="text-xs text-slate-500 mb-6">Sınırlı süre için kurulum ücreti alınmamaktadır.</p>
                            
                            <button 
                              onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                              className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 group-hover:scale-105"
                            >
                              {t.voiceBotPage.valueProp.btn} <ArrowRight className="w-4 h-4" />
                            </button>
                         </div>
                    </div>
                </div>
             </div>
         </div>
      </section>

      {/* VOICE LIBRARY COMPONENT */}
      <VoiceLibrary />

      {/* HOW IT WORKS STEPS */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
         <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-20">
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t.voiceBotPage.howItWorksTitle}</h2>
               <p className="text-slate-400 text-lg">{t.voiceBotPage.howItWorksSubtitle}</p>
            </div>

            <div className="space-y-24 relative">
               {/* Vertical Line */}
               <div className="hidden md:block absolute top-0 left-1/2 w-px h-full bg-slate-800 -translate-x-1/2 z-0"></div>

               {t.voiceBotPage.steps.map((step: any, index: number) => (
                  <div key={index} className={`flex flex-col md:flex-row items-center gap-12 relative z-10 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                     {/* Text Side */}
                     <div className="flex-1 text-center md:text-left">
                        <div className="inline-block w-12 h-12 bg-slate-800 text-purple-400 rounded-2xl font-bold text-xl flex items-center justify-center border border-slate-700 mb-6 shadow-lg">
                           {index + 1}
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{step.title}</h3>
                        <p className="text-slate-400 text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
                           {step.desc}
                        </p>
                     </div>

                     {/* Image Side */}
                     <div className="flex-1 w-full">
                        <div className="relative group">
                           <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                           <div className="relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                              <img 
                                 src={step.img} 
                                 alt={step.title} 
                                 className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                              />
                           </div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* LIVE SCENARIOS (Tabs) */}
      <section className="py-24 bg-slate-950 border-t border-slate-900">
         <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.voiceBotPage.scenarios.title}</h2>
               <p className="text-slate-400 text-lg">{t.voiceBotPage.scenarios.subtitle}</p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-12">
               <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 inline-flex">
                  <button 
                     onClick={() => setActiveTab('inbound')}
                     className={`px-6 py-3 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
                        activeTab === 'inbound' 
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                        : 'text-slate-400 hover:text-white'
                     }`}
                  >
                     <Phone className="w-4 h-4" /> {t.voiceBotPage.scenarios.inbound.label}
                  </button>
                  <button 
                     onClick={() => setActiveTab('outbound')}
                     className={`px-6 py-3 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
                        activeTab === 'outbound' 
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                        : 'text-slate-400 hover:text-white'
                     }`}
                  >
                     <PhoneForwarded className="w-4 h-4" /> {t.voiceBotPage.scenarios.outbound.label}
                  </button>
               </div>
            </div>

            {/* Tab Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto animate-fade-in-up">
               {t.voiceBotPage.scenarios[activeTab].cases.map((scenario: any, idx: number) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-purple-500/30 transition-all hover:bg-slate-900/80 group relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-purple-900/10 rounded-full -mr-12 -mt-12 pointer-events-none group-hover:bg-purple-900/20 transition-colors"></div>
                     
                     <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-purple-500/50 text-purple-400">
                           {activeTab === 'inbound' ? <Phone className="w-5 h-5" /> : <PhoneForwarded className="w-5 h-5" />}
                        </div>
                        <h4 className="font-bold text-white">{scenario.title}</h4>
                     </div>

                     <div className="space-y-4 text-sm">
                        {/* Message 1 */}
                        <div className={`flex gap-3 ${activeTab === 'inbound' ? 'flex-row' : 'flex-row-reverse'}`}>
                           <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${activeTab === 'inbound' ? 'bg-slate-700' : 'bg-purple-600'}`}>
                              <span className="text-xs font-bold text-white">{activeTab === 'inbound' ? 'C' : 'AI'}</span>
                           </div>
                           <div className={`p-3 rounded-2xl max-w-[85%] ${activeTab === 'inbound' ? 'bg-slate-800 rounded-tl-none text-slate-300' : 'bg-purple-900/30 border border-purple-500/30 rounded-tr-none text-purple-100'}`}>
                              {activeTab === 'inbound' ? scenario.caller : scenario.agent}
                           </div>
                        </div>

                        {/* Message 2 */}
                        <div className={`flex gap-3 ${activeTab === 'inbound' ? 'flex-row-reverse' : 'flex-row'}`}>
                           <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${activeTab === 'inbound' ? 'bg-purple-600' : 'bg-slate-700'}`}>
                              <span className="text-xs font-bold text-white">{activeTab === 'inbound' ? 'AI' : 'C'}</span>
                           </div>
                           <div className={`p-3 rounded-2xl max-w-[85%] ${activeTab === 'inbound' ? 'bg-purple-900/30 border border-purple-500/30 rounded-tr-none text-purple-100' : 'bg-slate-800 rounded-tl-none text-slate-300'}`}>
                              {activeTab === 'inbound' ? scenario.agent : scenario.caller}
                           </div>
                        </div>
                     </div>

                     <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-mono">00:24 • Call Active</span>
                        <div className="flex gap-1">
                           <div className="w-1 h-3 bg-green-500 rounded-full animate-music-bar" style={{animationDelay: '0s'}}></div>
                           <div className="w-1 h-3 bg-green-500 rounded-full animate-music-bar" style={{animationDelay: '0.2s'}}></div>
                           <div className="w-1 h-3 bg-green-500 rounded-full animate-music-bar" style={{animationDelay: '0.1s'}}></div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* TESTIMONIALS & WHITE LABEL */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative">
         <div className="container mx-auto px-4 md:px-6">
            
            {/* White Label Promo */}
            <div className="mb-20 bg-slate-800/50 border border-slate-700 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>
               <div className="relative z-10">
                  <div className="w-16 h-16 bg-white text-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl rotate-3">
                     <PenTool className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                     {t.voiceBotPage.whiteLabel.title}
                  </h2>
                  <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
                     {t.voiceBotPage.whiteLabel.desc}
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                     <div className="flex items-center gap-2 text-white font-bold bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-700">
                        <Settings className="w-4 h-4 text-purple-400" /> Özel Markalama
                     </div>
                     <div className="flex items-center gap-2 text-white font-bold bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-700">
                        <Wallet className="w-4 h-4 text-green-400" /> Kendi Fiyatınla Sat
                     </div>
                     <div className="flex items-center gap-2 text-white font-bold bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-700">
                        <UserCheck className="w-4 h-4 text-blue-400" /> Müşteri Alt Hesapları
                     </div>
                  </div>
               </div>
            </div>

            {/* Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
               {t.voiceBotPage.testimonials.map((review: any, idx: number) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-lg relative">
                     <div className="flex gap-1 text-yellow-500 mb-4">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                     </div>
                     <p className="text-slate-300 italic mb-6 leading-relaxed">
                        "{review.text}"
                     </p>
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-white">
                           {review.name.charAt(0)}
                        </div>
                        <div>
                           <div className="font-bold text-white">{review.name}</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider">{review.role}</div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>

         </div>
      </section>
      
      <style>{`
        @keyframes music-bar {
          0%, 100% { height: 20%; }
          50% { height: 100%; }
        }
        .animate-music-bar {
          animation: music-bar 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default VoiceChatbotPage;
