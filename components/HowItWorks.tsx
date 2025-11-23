
import React from 'react';
import { getSteps } from '../constants';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const HowItWorks: React.FC = () => {
  const { t } = useLanguage();
  const steps = getSteps(t);

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            3 Basit Adımda <span className="text-primary-400">Kendi SaaS Markanızı Kurun</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Karmaşık kurulum süreçleri yok. Mortanas AI altyapısını kullanarak dakikalar içinde ajans hizmetinizi başlatın.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg hover:border-primary-500/50 hover:shadow-primary-500/10 transition-all duration-300 text-center group">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-300 relative border border-slate-700 group-hover:border-primary-500">
                  <step.icon className="w-8 h-8 text-primary-400 group-hover:text-white transition-colors" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center font-bold text-sm border-2 border-slate-900">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
                
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-6 text-slate-600">
                    <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
