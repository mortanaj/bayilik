
import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, ArrowRight } from 'lucide-react';

const UrgencyBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ m: 14, s: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s === 0) {
          if (prev.m === 0) return prev;
          return { m: prev.m - 1, s: 59 };
        }
        return { ...prev, s: prev.s - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-slate-950 border-t border-red-900/30 py-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-red-900/5 pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-900/80 border border-red-500/30 rounded-2xl p-6 md:p-8 shadow-2xl shadow-red-900/20 backdrop-blur-sm">
            
            <div className="flex items-start gap-6">
                <div className="hidden md:flex w-16 h-16 bg-red-900/20 rounded-2xl items-center justify-center shrink-0 border border-red-500/30 animate-pulse">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                       <AlertTriangle className="w-6 h-6 text-red-500 md:hidden" />
                       Kapasite Uyarısı
                    </h3>
                    <p className="text-slate-400 max-w-xl leading-relaxed">
                        Sunucu kapasitemiz <strong className="text-red-400">Türkiye Bölgesi için %94 doluluğa</strong> ulaşmıştır. 
                        Bu oran %100'e ulaştığında yeni ajans kaydı alımı <strong>3 ay süreyle</strong> durdurulacaktır.
                    </p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
                <div className="bg-slate-950 px-6 py-3 rounded-xl border border-slate-800 flex flex-col items-center min-w-[140px]">
                    <span className="text-xs text-slate-500 font-semibold uppercase mb-1">Kalan Süre</span>
                    <div className="text-3xl font-mono font-bold text-red-500 tracking-widest">
                        00:{timeLeft.m.toString().padStart(2, '0')}:{timeLeft.s.toString().padStart(2, '0')}
                    </div>
                </div>
                <a 
                  href="https://mortanas.com/strategycall" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto whitespace-nowrap bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
                >
                    Hemen Başvur <ArrowRight className="w-5 h-5" />
                </a>
            </div>

        </div>
      </div>
    </section>
  );
};

export default UrgencyBanner;
