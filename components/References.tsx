
import React from 'react';
import { Layers, Command, Hexagon, Triangle, Zap, Activity, Box, Circle, Globe, Aperture } from 'lucide-react';

const PARTNERS = [
  { name: "MetaMedia", icon: Layers },
  { name: "Focus Digital", icon: Command },
  { name: "ScaleUp Agency", icon: Zap },
  { name: "NextGen AI", icon: Hexagon },
  { name: "Elite Soft", icon: Triangle },
  { name: "Growth Partners", icon: Activity },
  { name: "Nova Web", icon: Box },
  { name: "Vertex", icon: Circle },
  { name: "Global Flow", icon: Globe },
  { name: "Pixel Art", icon: Aperture },
];

const References: React.FC = () => {
  return (
    <section className="py-16 bg-slate-900 border-t border-slate-800 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 mb-10 text-center">
        <p className="text-slate-500 font-medium uppercase tracking-widest text-xs mb-2">Global Güven</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          200+ Dijital Ajans <span className="text-primary-500">Altyapımızı Kullanıyor</span>
        </h2>
      </div>

      <div className="relative w-full">
        {/* Gradients for fade effect - Dark Mode */}
        <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

        <div className="flex animate-ref-scroll w-max">
          {/* Render list twice for seamless loop */}
          {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-3 mx-8 opacity-40 hover:opacity-100 transition-all duration-500 cursor-default group"
            >
              <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-primary-900/30 border border-slate-700 group-hover:border-primary-500/30 transition-colors">
                 <partner.icon className="w-8 h-8 text-slate-400 group-hover:text-primary-400" />
              </div>
              <span className="text-xl font-bold text-slate-500 group-hover:text-white transition-colors">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ref-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ref-scroll {
          animation: ref-scroll 60s linear infinite;
        }
        /* Pause on hover */
        .animate-ref-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default References;
