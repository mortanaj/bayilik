
import React from 'react';
import { Building2, Stethoscope, ShoppingBag, Coffee, Home, Dumbbell, Scissors, Briefcase, ArrowRight, LayoutGrid } from 'lucide-react';
import { getSystemModules, getSectors } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Modules: React.FC = () => {
  const { t, lang } = useLanguage();
  const modules = getSystemModules(t);
  const sectors = getSectors(lang);

  return (
    <section id="modules" className="py-20 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      {/* Ambient Glows - More subtle now */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Sectors Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.modules.title} <span className="text-primary-400">{t.modules.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            {t.modules.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-24">
          {sectors.map((sector, idx) => (
            <div key={idx} className="group bg-slate-900/40 backdrop-blur-sm hover:bg-slate-800 border border-slate-800 hover:border-primary-500/30 p-4 rounded-xl transition-all duration-300 flex items-center gap-3 text-left">
              <div className="w-10 h-10 bg-slate-800 group-hover:bg-primary-600 rounded-lg flex items-center justify-center transition-all duration-300 border border-slate-700 group-hover:border-primary-500 shrink-0">
                <sector.icon className="w-5 h-5 text-primary-400 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white leading-tight">{sector.name}</h3>
                <p className="text-slate-500 text-[10px] hidden md:block line-clamp-1 mt-0.5">{sector.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Modules Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary-600/10 border border-primary-500/20 text-primary-400 px-3 py-1 rounded-full text-xs font-bold mb-4">
              <LayoutGrid className="w-3 h-3" />
              <span>{t.modules.systemModules}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t.modules.featuresTitle}
            </h2>
            <p className="text-slate-400 max-w-2xl text-sm md:text-base">
              {t.modules.featuresDesc}
            </p>
        </div>

        {/* Module Cards Grid - Updated for 4 columns and cleaner look */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {modules.map((module, idx) => (
              <div 
                key={idx} 
                className="group relative bg-slate-900/30 hover:bg-slate-800/60 backdrop-blur-sm border border-slate-800 hover:border-primary-500/30 rounded-xl p-5 transition-all duration-300 flex flex-col h-full"
              >
                {/* Header: Icon & Title */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-slate-800/80 rounded-lg border border-slate-700 flex items-center justify-center text-primary-500 group-hover:text-white group-hover:bg-primary-600 group-hover:border-primary-500 transition-all duration-300 shadow-sm">
                    <module.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white leading-tight group-hover:text-primary-200 transition-colors">
                    {module.title}
                  </h3>
                </div>
                
                {/* Description */}
                <p className="text-slate-400 text-xs leading-relaxed border-t border-slate-800/50 pt-3 mt-auto group-hover:border-slate-700/50 transition-colors">
                  {module.desc}
                </p>
              </div>
            ))}
        </div>
        
        {/* Call to Action Box */}
        <div className="mt-20 bg-slate-900 rounded-2xl p-1 border border-slate-800 shadow-xl max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800/80 rounded-[14px] p-8 relative overflow-hidden group flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-64 h-full bg-primary-600/5 blur-3xl group-hover:bg-primary-600/10 transition-all duration-500 pointer-events-none"></div>
            
            <div className="relative z-10 text-center md:text-left">
                 <h3 className="text-xl font-bold text-white mb-2">{t.modules.byokTitle}</h3>
                 <p className="text-slate-400 text-sm max-w-lg">
                   {t.modules.byokDesc}
                 </p>
            </div>
            
            <a 
                 href="https://mortanas.com/strategycall"
                 className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-primary-50 transition-colors whitespace-nowrap shadow-lg flex items-center gap-2 text-sm transform hover:scale-105 duration-300 relative z-10"
              >
                {t.modules.byokBtn} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Modules;
