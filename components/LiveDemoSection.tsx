
import React from 'react';
import { ExternalLink, Lock, Monitor, MousePointerClick, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const LiveDemoSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="demo" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-900/30 border border-blue-800 text-blue-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 backdrop-blur-sm animate-pulse">
            <Monitor className="w-4 h-4" />
            <span>{t.liveDemo.badge}</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t.liveDemo.title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            {t.liveDemo.subtitle}
          </p>
        </div>

        {/* Browser Mockup Container */}
        <div className="max-w-5xl mx-auto relative group">
          
          {/* Glow Effect behind the browser */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden">
            
            {/* Browser Header */}
            <div className="bg-slate-800/80 backdrop-blur-md p-4 flex items-center gap-4 border-b border-slate-700 sticky top-0 z-20">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              
              {/* Address Bar */}
              <div className="flex-1 bg-slate-950/50 rounded-lg py-2 px-4 flex items-center justify-between text-xs md:text-sm border border-slate-700/50 text-slate-400 font-mono">
                 <div className="flex items-center gap-2">
                   <Lock className="w-3 h-3 text-green-500" />
                   <span className="text-green-500">https://</span>
                   <span className="text-white">{t.liveDemo.browserUrl}</span>
                 </div>
                 <ExternalLink className="w-3 h-3 opacity-50" />
              </div>
            </div>

            {/* Browser Content (Preview Area) */}
            <div className="relative bg-slate-950 aspect-video md:aspect-[16/8] flex flex-col items-center justify-center overflow-hidden group-hover:bg-slate-900/50 transition-colors">
               
               {/* Abstract Dashboard Representation */}
               <div className="absolute inset-0 opacity-20 pointer-events-none select-none flex items-center justify-center scale-105 group-hover:scale-100 transition-transform duration-700">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop" 
                    alt="Dashboard Preview" 
                    className="w-full h-full object-cover filter blur-sm grayscale group-hover:grayscale-0 group-hover:blur-[2px] transition-all duration-500"
                  />
               </div>

               {/* Floating CTA Card */}
               <div className="relative z-10 bg-slate-900/90 backdrop-blur-xl p-8 rounded-2xl border border-slate-700 shadow-2xl text-center max-w-md mx-4 transform transition-all duration-500 hover:scale-105">
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-600/40 animate-bounce-slow">
                    <MousePointerClick className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {t.liveDemo.cta}
                  </h3>
                  
                  <div className="flex flex-wrap justify-center gap-3 mb-8 text-xs text-slate-400">
                     <span className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                       <ShieldCheck className="w-3 h-3 text-green-400" /> Kayıt Yok
                     </span>
                     <span className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                       <ShieldCheck className="w-3 h-3 text-green-400" /> Kredi Kartı Yok
                     </span>
                  </div>

                  <a 
                    href="https://app.mortanas.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full bg-white hover:bg-slate-100 text-slate-900 font-bold py-4 rounded-xl transition-all shadow-xl shadow-white/10 hover:shadow-white/20 text-lg"
                  >
                    Demoyu Başlat
                  </a>
                  
                  <p className="text-[10px] text-slate-500 mt-4">
                    * {t.liveDemo.note}
                  </p>
               </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LiveDemoSection;
