
import React from 'react';
import { UserPlus, MousePointerClick, Database, Share2, Banknote, ArrowRight, Bot } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getSteps } from '../constants';

const SystemWorkflow: React.FC = () => {
  const { t } = useLanguage();
  const steps = getSteps(t);

  return (
    <section className="py-24 relative overflow-hidden bg-slate-900">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 text-slate-300 px-4 py-1.5 rounded-full text-sm font-bold mb-6 backdrop-blur-sm">
            <Bot className="w-4 h-4 text-primary-500" />
            <span>{t.workflow.badge}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t.workflow.title} <span className="text-primary-400">{t.workflow.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            {t.workflow.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-[80%] h-1 bg-slate-800 -translate-y-1/2 z-0 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 w-full animate-pulse"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {/* Steps 1-4 */}
            {steps.map((step, index) => (
              <div 
                key={step.id} 
                className={`relative group bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border ${step.border} shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
              >
                <div className={`w-12 h-12 ${step.bg} rounded-xl flex items-center justify-center mb-4 border ${step.border} shadow-inner group-hover:scale-110 transition-transform`}>
                  <step.icon className={`w-6 h-6 ${step.color}`} />
                </div>
                
                <div className="absolute top-6 right-6 text-slate-700 font-black text-4xl opacity-20 select-none">
                  {step.id}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.desc}
                </p>

                {/* Mobile Arrow */}
                <div className="lg:hidden flex justify-center mt-4 text-slate-700">
                  <ArrowRight className="w-5 h-5 rotate-90" />
                </div>
              </div>
            ))}

            {/* Step 5: Final Goal */}
            <div className="relative group bg-gradient-to-b from-green-900/40 to-slate-900 backdrop-blur-md p-6 rounded-2xl border border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.2)] hover:shadow-[0_0_50px_rgba(34,197,94,0.4)] transition-all duration-300 hover:-translate-y-2 transform lg:scale-110 z-20">
                <div className="absolute -top-3 -right-3 bg-green-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full animate-bounce shadow-lg">
                  {t.workflow.goal}
                </div>
                
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-green-500/50 group-hover:rotate-12 transition-transform">
                  <Banknote className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-extrabold text-white mb-2">
                  {t.workflow.goalTitle}
                </h3>
                <p className="text-green-200/70 text-sm leading-relaxed font-medium">
                  {t.workflow.goalDesc}
                </p>
                
                <div className="mt-4 pt-4 border-t border-green-500/30 flex items-center justify-between">
                   <span className="text-xs text-green-400 font-bold uppercase tracking-wider">{t.workflow.systemActive}</span>
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
           <button 
             onClick={() => window.dispatchEvent(new CustomEvent('open-strategy-modal'))}
             className="bg-white text-slate-900 hover:bg-slate-200 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-white/10 flex items-center justify-center gap-2 mx-auto"
           >
             {t.workflow.cta} <ArrowRight className="w-5 h-5" />
           </button>
           <p className="mt-4 text-slate-500 text-sm">
             {t.workflow.ctaDesc}
           </p>
        </div>
      </div>
    </section>
  );
};

export default SystemWorkflow;
