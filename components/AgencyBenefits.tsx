
import React from 'react';
import { Rocket, Wallet, Users, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AgencyBenefits: React.FC = () => {
  const { t } = useLanguage();
  const { agencyBenefits } = t;

  const icons = [Rocket, Wallet, Zap, Users];
  const gradients = [
    "from-purple-600 to-blue-600",
    "from-green-600 to-emerald-600",
    "from-orange-600 to-red-600",
    "from-pink-600 to-rose-600"
  ];

  return (
    <section className="py-20 relative bg-slate-900 border-b border-slate-800/50">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-12">
           <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 backdrop-blur-sm">
              <Rocket className="w-4 h-4 text-primary-500" />
              <span>{agencyBenefits.badge}</span>
           </div>
           
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
             {agencyBenefits.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">{agencyBenefits.titleHighlight}</span>
           </h2>
           <p className="text-slate-400 max-w-2xl mx-auto text-lg">
             {agencyBenefits.subtitle}
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {agencyBenefits.items.map((item: any, idx: number) => {
             const Icon = icons[idx];
             return (
               <div key={idx} className="bg-slate-900/50 hover:bg-slate-800 border border-slate-800 p-6 rounded-2xl transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl hover:border-slate-700">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradients[idx]} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                     <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
               </div>
             )
          })}
        </div>

      </div>
    </section>
  );
};

export default AgencyBenefits;