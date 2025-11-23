
import React from 'react';
import { MessageSquare, Zap, Globe, Share2, Shield, ArrowRight, MessageCircle, Slack, Instagram, Mail, TrendingUp, Smile, Wallet, PenTool, Settings, UserCheck, Clock, CheckCircle, LayoutDashboard, BarChart3, Link2, Check, Layers, Languages, Workflow } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const TextChatbotPage: React.FC = () => {
  const { t } = useLanguage();

  // Map generic icons to the features for the white label section since it's dynamic now
  const featureIcons = [Settings, Wallet, LayoutDashboard, Zap];
  const featureColors = ["text-purple-400", "text-green-400", "text-blue-400", "text-yellow-400"];
  const featureBgs = ["bg-purple-900/20", "bg-green-900/20", "bg-blue-900/20", "bg-yellow-900/20"];

  // Custom icons for the capabilities section
  const capIcons = [Layers, Languages, Workflow];
  const capColors = ["text-blue-400", "text-pink-400", "text-orange-400"];

  return (
    <div className="pt-24 min-h-screen bg-slate-900 font-sans">
      {/* HERO SECTION */}
      <section className="relative py-20 pb-32 overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-900/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary-900/30 border border-primary-500/30 text-primary-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-fade-in-up">
              <MessageSquare className="w-4 h-4" />
              <span>{t.textBotPage.badge}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              {t.textBotPage.title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
                {t.textBotPage.titleHighlight}
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              {t.textBotPage.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary-600/30 flex items-center gap-2"
              >
                {t.textBotPage.cta} <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2"
              >
                {t.textBotPage.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Chat Preview Visual */}
          <div className="max-w-5xl mx-auto bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative animate-fade-in-up delay-100 z-10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-primary-500"></div>
            <div className="p-4 bg-slate-900/50 border-b border-slate-700 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xs text-slate-500 font-mono flex-1 text-center">Mortanas Omni-Channel Inbox</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 min-h-[400px]">
               {/* Sidebar */}
               <div className="border-r border-slate-700 p-4 hidden md:block bg-slate-900/30">
                  <div className="space-y-3">
                    {[
                      { name: "Ahmet Yılmaz", msg: "Fiyat listenizi alabilir miyim?", time: "2d", icon: MessageCircle, color: "text-green-400" },
                      { name: "Selin Demir", msg: "Randevu oluşturmak istiyorum.", time: "5d", icon: Instagram, color: "text-pink-400" },
                      { name: "Tech Corp", msg: "API entegrasyonu hakkında...", time: "12d", icon: Mail, color: "text-blue-400" },
                    ].map((chat, i) => (
                      <div key={i} className={`p-3 rounded-lg flex items-start gap-3 cursor-pointer ${i === 0 ? 'bg-slate-800 border border-slate-700' : 'hover:bg-slate-800/50'}`}>
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0 relative">
                           <span className="text-xs font-bold text-white">{chat.name.charAt(0)}</span>
                           <chat.icon className={`w-4 h-4 absolute -bottom-1 -right-1 ${chat.color} bg-slate-900 rounded-full p-0.5`} />
                        </div>
                        <div className="overflow-hidden">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-bold text-white truncate">{chat.name}</span>
                            <span className="text-slate-500">{chat.time}</span>
                          </div>
                          <p className="text-xs text-slate-400 truncate">{chat.msg}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
               
               {/* Chat Area */}
               <div className="col-span-2 p-6 flex flex-col justify-between bg-slate-900/50">
                  <div className="space-y-6">
                    <div className="flex items-start gap-3">
                       <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                         <span className="text-xs text-white">AY</span>
                       </div>
                       <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700 max-w-[80%]">
                         <p className="text-slate-300 text-sm">Merhaba, kurumsal paketleriniz hakkında bilgi alabilir miyim? Fiyatlarınız web sitenizde güncel mi?</p>
                       </div>
                    </div>
                    
                    <div className="flex items-start gap-3 flex-row-reverse">
                       <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-600/20">
                         <Zap className="w-4 h-4 text-white" />
                       </div>
                       <div className="bg-primary-900/20 p-4 rounded-2xl rounded-tr-none border border-primary-500/20 max-w-[80%]">
                         <p className="text-slate-200 text-sm">Merhaba Ahmet Bey! 👋 İlginiz için teşekkürler. Evet, fiyatlarımız günceldir. Kurumsal paketlerimiz işletmenizin büyüklüğüne göre özelleştirilebilir.</p>
                         <div className="mt-3 pt-3 border-t border-primary-500/20">
                            <p className="text-primary-300 text-xs font-bold mb-2">Size uygun paketi önermem için:</p>
                            <div className="flex flex-wrap gap-2">
                              <button className="px-3 py-1 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-500 transition-colors">Fiyat Listesi Gönder</button>
                              <button className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-lg hover:bg-slate-700 transition-colors">Demo Randevusu</button>
                            </div>
                         </div>
                       </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 relative">
                    <input disabled placeholder="Yapay zeka yanıt oluşturuyor..." className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-500 cursor-not-allowed" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Zap className="w-4 h-4 text-primary-500 animate-pulse" />
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW CAPABILITIES SECTION (FLOATING BAR) */}
      <div className="relative z-20 -mt-10 mb-20">
         <div className="container mx-auto px-4 md:px-6">
             <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl shadow-black/50 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-700/50 relative overflow-hidden">
                 {/* Background Glow */}
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50"></div>
                 
                 {t.textBotPage.capabilities.items.map((cap: any, idx: number) => {
                    const Icon = capIcons[idx] || Zap;
                    return (
                      <div key={idx} className="p-6 flex items-center gap-4 group hover:bg-slate-800/50 transition-colors">
                         <div className={`w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ${capColors[idx]}`}>
                            <Icon className="w-6 h-6" />
                         </div>
                         <div>
                            <div className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">{cap.label}</div>
                            <div className="text-2xl md:text-3xl font-black text-white mb-0.5 leading-none">{cap.val}</div>
                            <div className="text-slate-400 text-xs font-medium">{cap.sub}</div>
                         </div>
                      </div>
                    )
                 })}
             </div>
         </div>
      </div>

      {/* COST SAVING / VALUE PROP */}
      <section className="py-16 bg-slate-950 border-y border-slate-800 relative overflow-hidden">
         <div className="absolute inset-0 bg-green-900/5 pointer-events-none"></div>
         <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-2xl border border-green-900/30 shadow-xl">
               <div className="flex-1">
                  <div className="inline-flex items-center gap-2 text-green-400 font-bold mb-2 text-sm bg-green-900/20 px-3 py-1 rounded-full border border-green-900/50">
                     <Wallet className="w-4 h-4" /> {t.textBotPage.costSaving.tag}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                     {t.textBotPage.costSaving.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                     {t.textBotPage.costSaving.desc}
                  </p>
               </div>
               <div className="flex items-center gap-4 text-center">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-700">
                     <div className="text-xs text-slate-500 mb-1">ManyChat</div>
                     <div className="text-red-400 font-bold line-through">$15/mo</div>
                  </div>
                  <div className="text-slate-600 font-bold">+</div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-700">
                     <div className="text-xs text-slate-500 mb-1">n8n</div>
                     <div className="text-red-400 font-bold line-through">$50/mo</div>
                  </div>
                  <div className="text-slate-600 font-bold">=</div>
                  <div className="bg-green-900/20 p-4 rounded-xl border border-green-500/30">
                     <div className="text-xs text-green-300 mb-1">Mortanas</div>
                     <div className="text-white font-bold text-xl">ÜCRETSİZ</div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* REDESIGNED BUSINESS RESULTS */}
      <section className="py-24 bg-slate-900 relative">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
         
         <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.textBotPage.whyLove.title}</h2>
               <p className="text-slate-400 max-w-2xl mx-auto">{t.textBotPage.whyLove.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
               {/* Card 1 - Response Speed */}
               <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700 hover:border-primary-500/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-900/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-full blur-2xl group-hover:bg-primary-500/10 transition-all"></div>
                  
                  <div className="flex items-center justify-between mb-6">
                     <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-700 group-hover:border-primary-500/50">
                        <Clock className="w-6 h-6 text-primary-400" />
                     </div>
                     <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase font-bold">Ort. Yanıt</p>
                        <p className="text-white font-mono text-sm">0.2 sn</p>
                     </div>
                  </div>
                  
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-primary-200 mb-2">
                    {t.textBotPage.whyLove.items[0].stat}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{t.textBotPage.whyLove.items[0].title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{t.textBotPage.whyLove.items[0].desc}</p>
                  
                  {/* Visual Graph */}
                  <div className="bg-slate-900 rounded-lg p-3 border border-slate-800">
                     <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                        <span>AI Hızı</span>
                        <span>İnsan Hızı</span>
                     </div>
                     <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mb-2">
                        <div className="h-full bg-primary-500 w-[95%]"></div>
                     </div>
                     <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-600 w-[20%]"></div>
                     </div>
                  </div>
               </div>

               {/* Card 2 - Leads */}
               <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700 hover:border-green-500/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-900/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-2xl group-hover:bg-green-500/10 transition-all"></div>
                  
                  <div className="flex items-center justify-between mb-6">
                     <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-700 group-hover:border-green-500/50">
                        <TrendingUp className="w-6 h-6 text-green-400" />
                     </div>
                     <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase font-bold">Dönüşüm</p>
                        <p className="text-green-400 font-mono text-sm">↑ Yüksek</p>
                     </div>
                  </div>
                  
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-green-200 mb-2">
                    {t.textBotPage.whyLove.items[1].stat}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{t.textBotPage.whyLove.items[1].title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{t.textBotPage.whyLove.items[1].desc}</p>

                  {/* Visual Graph */}
                  <div className="flex items-end gap-2 h-10 mt-auto px-2">
                     <div className="flex-1 bg-slate-700/50 rounded-t-sm h-[30%]"></div>
                     <div className="flex-1 bg-slate-700/50 rounded-t-sm h-[45%]"></div>
                     <div className="flex-1 bg-slate-700/50 rounded-t-sm h-[40%]"></div>
                     <div className="flex-1 bg-green-500 rounded-t-sm h-[80%] relative group-hover:h-[100%] transition-all duration-500">
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-green-500 text-slate-900 text-[10px] font-bold px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">3x</div>
                     </div>
                  </div>
               </div>

               {/* Card 3 - 24/7 */}
               <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-900/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all"></div>
                  
                  <div className="flex items-center justify-between mb-6">
                     <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-700 group-hover:border-purple-500/50">
                        <Smile className="w-6 h-6 text-purple-400" />
                     </div>
                     <div className="text-right">
                        <div className="inline-flex items-center gap-1.5 bg-purple-900/30 border border-purple-500/30 px-2 py-0.5 rounded text-[10px] text-purple-300 font-bold uppercase">
                           <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span> Live
                        </div>
                     </div>
                  </div>
                  
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-2">
                    {t.textBotPage.whyLove.items[2].stat}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{t.textBotPage.whyLove.items[2].title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{t.textBotPage.whyLove.items[2].desc}</p>

                  {/* Visual Graph */}
                  <div className="bg-slate-900 rounded-lg p-3 border border-slate-800 flex items-center justify-center">
                      <div className="flex gap-1 items-center">
                         {[...Array(12)].map((_, i) => (
                            <div key={i} className={`w-1.5 h-6 rounded-full ${i > 3 && i < 8 ? 'bg-slate-700' : 'bg-purple-500'}`} title={i > 3 && i < 8 ? 'Office Closed' : 'Active'}></div>
                         ))}
                      </div>
                      <div className="ml-3 text-[10px] text-slate-500 leading-tight">
                         <span className="text-purple-400 font-bold block">Gece/Gündüz</span>
                         Aktif Satış
                      </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* HOW IT WORKS (ZIG ZAG) */}
      <section className="py-24 bg-slate-900">
         <div className="container mx-auto px-4 md:px-6">
             <div className="text-center mb-20">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.workflow.badge}</h2>
                <p className="text-slate-400 text-lg">AI Chatbot'ları satın / Kodlama gerektirmeyen kolay 60 saniyelik kurulum</p>
             </div>

             <div className="space-y-24">
                {t.textBotPage.steps.map((step: any, index: number) => (
                   <div key={index} className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="flex-1">
                         <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-600 text-white font-bold mb-6 shadow-lg shadow-primary-600/30">
                            {index + 1}
                         </div>
                         <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{step.title}</h3>
                         <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
                      </div>
                      <div className="flex-1 w-full">
                         <div className="relative group rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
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
      </section>

      {/* WHITE LABEL (UPDATED WITH NEW CONTENT) */}
      <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-800">
         <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800/20 via-transparent to-transparent"></div>
         <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-5xl mx-auto text-center bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-12 shadow-2xl">
               <div className="w-16 h-16 bg-white text-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl transform rotate-3">
                  <PenTool className="w-8 h-8" />
               </div>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.textBotPage.whiteLabel.title}</h2>
               <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">{t.textBotPage.whiteLabel.desc}</p>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-8">
                  {t.textBotPage.whiteLabel.features.map((feat: any, idx: number) => {
                    const Icon = featureIcons[idx] || Settings;
                    return (
                      <div key={idx} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex items-center gap-4 hover:border-primary-500/30 transition-colors">
                        <div className={`${featureBgs[idx]} p-3 rounded-lg shrink-0`}>
                          <Icon className={`w-6 h-6 ${featureColors[idx]}`} />
                        </div>
                        <div>
                            <div className="font-bold text-white text-base">{feat.title}</div>
                            <div className="text-sm text-slate-500 leading-tight mt-1">{feat.desc}</div>
                        </div>
                      </div>
                    )
                  })}
               </div>

               <button 
                 onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
                 className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary-600/20"
               >
                 {t.textBotPage.whiteLabel.cta}
               </button>
            </div>
         </div>
      </section>

      {/* INTEGRATIONS - REDESIGNED */}
      <section className="py-24 bg-slate-950 border-t border-slate-800/50 relative overflow-hidden">
        {/* Ambient Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
             <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 backdrop-blur-sm">
                <Link2 className="w-4 h-4 text-white" />
                <span>Entegrasyonlar</span>
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.textBotPage.integrationTitle}</h2>
             <p className="text-slate-400 max-w-xl mx-auto text-lg">{t.textBotPage.integrationDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
             
             {/* WhatsApp Card */}
             <div className="group relative p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-green-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-900/20 flex flex-col items-center text-center overflow-hidden">
               <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="relative w-16 h-16 mb-6 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:border-green-500 group-hover:scale-110 transition-all shadow-lg">
                 <MessageCircle className="w-8 h-8 text-green-500" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2">WhatsApp</h3>
               <p className="text-slate-500 text-sm mb-4">Otomatik yanıtlar ve kampanya yönetimi.</p>
               <div className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-900/20 px-3 py-1 rounded-full border border-green-900/30">
                 <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Bağlandı
               </div>
             </div>

             {/* Instagram Card */}
             <div className="group relative p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-pink-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-900/20 flex flex-col items-center text-center overflow-hidden">
               <div className="absolute inset-0 bg-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="relative w-16 h-16 mb-6 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:border-pink-500 group-hover:scale-110 transition-all shadow-lg">
                 <Instagram className="w-8 h-8 text-pink-500" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2">Instagram</h3>
               <p className="text-slate-500 text-sm mb-4">DM otomasyonu ve hikaye yanıtları.</p>
               <div className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-pink-400 bg-pink-900/20 px-3 py-1 rounded-full border border-pink-900/30">
                 <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse"></span> Bağlandı
               </div>
             </div>

             {/* Slack Card */}
             <div className="group relative p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/20 flex flex-col items-center text-center overflow-hidden">
               <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="relative w-16 h-16 mb-6 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:border-purple-500 group-hover:scale-110 transition-all shadow-lg">
                 <Slack className="w-8 h-8 text-purple-500" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2">Slack</h3>
               <p className="text-slate-500 text-sm mb-4">Takım içi bildirimler ve iş akışları.</p>
               <div className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-900/20 px-3 py-1 rounded-full border border-purple-900/30">
                 <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span> Bağlandı
               </div>
             </div>

             {/* Web Widget Card */}
             <div className="group relative p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20 flex flex-col items-center text-center overflow-hidden">
               <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="relative w-16 h-16 mb-6 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:border-blue-500 group-hover:scale-110 transition-all shadow-lg">
                 <Globe className="w-8 h-8 text-blue-500" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2">Web Widget</h3>
               <p className="text-slate-500 text-sm mb-4">Herhangi bir siteye tek satır kod ile ekle.</p>
               <div className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-900/20 px-3 py-1 rounded-full border border-blue-900/30">
                 <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span> Bağlandı
               </div>
             </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default TextChatbotPage;
