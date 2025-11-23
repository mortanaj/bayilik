
import React, { useState } from 'react';
import { AlertTriangle, Play, TrendingUp, Globe, Zap, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AiShiftSection: React.FC = () => {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden border-b border-slate-800/50">
      {/* Subtle Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.2)]">
            <AlertTriangle className="w-4 h-4" />
            <span>{t.aiShift.badge}</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {t.aiShift.title} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-500">
              {t.aiShift.titleHighlight}
            </span>
          </h2>
          
          <p className="text-slate-400 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            {t.aiShift.subtitle}
          </p>
        </div>

        {/* Video Container */}
        <div className="max-w-5xl mx-auto mb-24 relative group">
           {/* Glowing Background */}
           <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-orange-600 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
           
           <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl aspect-video">
              {!isPlaying ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-sm z-10 cursor-pointer group/play transition-colors hover:bg-slate-900/40" onClick={() => setIsPlaying(true)}>
                   {/* Video Thumbnail / Poster */}
                   <img 
                     src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop" 
                     alt="AI Agency Future" 
                     className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover/play:scale-105 transition-transform duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

                   {/* Play Button */}
                   <div className="relative z-20 w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-xl group-hover/play:scale-110 transition-transform duration-300">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-600/50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-red-600 opacity-0 group-hover/play:opacity-100 transition-opacity duration-300"></div>
                        <Play className="w-8 h-8 text-white fill-current ml-1 relative z-10" />
                      </div>
                   </div>
                   <h3 className="relative z-20 mt-6 text-2xl font-bold text-white tracking-wide drop-shadow-md">{t.aiShift.videoTitle}</h3>
                   <p className="relative z-20 text-slate-300 text-sm mt-2 font-medium flex items-center gap-1">
                     <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> Şimdi İzle (3:42)
                   </p>
                </div>
              ) : (
                <div className="relative w-full h-full bg-black">
                    <button 
                      onClick={() => setIsPlaying(false)}
                      className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors border border-white/10"
                    >
                      <X className="w-6 h-6" />
                    </button>
                    <video 
                      src="ajans.mp4" 
                      controls 
                      autoPlay 
                      className="w-full h-full object-cover"
                    >
                      Your browser does not support the video tag.
                    </video>
                </div>
              )}
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 max-w-6xl mx-auto">
           {/* Stat 1 */}
           <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl hover:bg-slate-900/60 hover:border-red-500/40 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full -mr-16 -mt-16 transition-all group-hover:bg-red-500/10"></div>
              
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-slate-700 group-hover:border-red-500/30 shadow-lg">
                 <TrendingUp className="w-8 h-8 text-red-500 transform rotate-180" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 pr-4">{t.aiShift.stat1Title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {t.aiShift.stat1Desc}
              </p>
           </div>

           {/* Stat 2 */}
           <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl hover:bg-slate-900/60 hover:border-purple-500/40 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16 transition-all group-hover:bg-purple-500/10"></div>

              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-slate-700 group-hover:border-purple-500/30 shadow-lg">
                 <Globe className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 pr-4">{t.aiShift.stat2Title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {t.aiShift.stat2Desc}
              </p>
           </div>

           {/* Stat 3 */}
           <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl hover:bg-slate-900/60 hover:border-green-500/40 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -mr-16 -mt-16 transition-all group-hover:bg-green-500/10"></div>

              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-slate-700 group-hover:border-green-500/30 shadow-lg">
                 <Zap className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 pr-4">{t.aiShift.stat3Title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {t.aiShift.stat3Desc}
              </p>
           </div>
        </div>

        {/* Optional CTA to guide user further */}
        <div className="mt-16 text-center">
          <button 
             onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
             className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium group"
          >
             Bu Değişime Nasıl Ayak Uydurursunuz? <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default AiShiftSection;
