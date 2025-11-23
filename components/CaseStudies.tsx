
import React from 'react';
import { ArrowRight, Quote, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CaseStudies: React.FC = () => {
  const { t } = useLanguage();
  const { stories } = t.caseStudies;

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-900/20 border border-blue-500/30 text-blue-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-fade-in">
            <TrendingUp className="w-4 h-4" />
            <span>{t.caseStudies.badge}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {t.caseStudies.title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            {t.caseStudies.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story: any, idx: number) => (
            <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-primary-500/30 transition-all duration-300 hover:bg-slate-800 flex flex-col h-full group">
              {/* Profile Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-600 group-hover:border-primary-500 transition-colors">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{story.name}</h4>
                  <p className="text-slate-400 text-sm">{story.role}</p>
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="space-y-4 mb-8 flex-1">
                <div className="bg-red-900/10 p-4 rounded-xl border border-red-900/20">
                  <p className="text-xs text-red-400 font-bold uppercase mb-1">Sorun</p>
                  <p className="text-slate-300 text-sm">{story.problem}</p>
                </div>
                <div className="bg-green-900/10 p-4 rounded-xl border border-green-900/20">
                  <p className="text-xs text-green-400 font-bold uppercase mb-1">Çözüm</p>
                  <p className="text-slate-300 text-sm flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    {story.solution}
                  </p>
                </div>
              </div>

              {/* Result Highlight */}
              <div className="mb-6">
                <div className="text-3xl font-black text-white mb-1 tracking-tight">
                  {story.result.split('(')[0]}
                </div>
                <div className="text-sm text-primary-400 font-bold">
                   ({story.result.split('(')[1] || ''}
                </div>
              </div>

              {/* Quote */}
              <div className="relative mt-auto pt-6 border-t border-slate-700/50">
                <Quote className="absolute top-6 left-0 w-6 h-6 text-slate-600/50 -translate-y-full" />
                <p className="text-slate-400 text-sm italic leading-relaxed pl-4">
                  "{story.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://mortanas.com/strategycall"
            className="inline-flex items-center gap-2 text-white font-bold hover:text-primary-400 transition-colors group"
          >
            Siz de Kendi Başarı Hikayenizi Yazın <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
