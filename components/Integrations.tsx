
import React from 'react';
import { INTEGRATIONS } from '../constants';

const Integrations: React.FC = () => {
  return (
    <section className="py-16 border-y border-slate-800/50 overflow-hidden bg-slate-900/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6 text-center mb-10">
        <h2 className="text-2xl font-bold text-white">
          Favori Araçlarınızla <span className="text-primary-500">Tam Entegre</span>
        </h2>
      </div>

      <div className="relative w-full">
        {/* Gradients for fade effect */}
        <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

        <div className="flex animate-scroll w-max">
           {/* Render list twice for infinite loop */}
           {[...INTEGRATIONS, ...INTEGRATIONS].map((integration, idx) => (
             <div key={idx} className="flex items-center gap-3 mx-8 opacity-60 hover:opacity-100 transition-all duration-300">
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                  <integration.icon className="w-6 h-6 text-primary-400" />
                </div>
                <span className="font-bold text-lg text-white">{integration.name}</span>
             </div>
           ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Integrations;
