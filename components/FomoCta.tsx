
import React, { useState, useEffect } from 'react';
import { Timer, ArrowRight, CheckCircle2, CreditCard, ShieldCheck, Zap, Users } from 'lucide-react';

const FomoCta: React.FC = () => {
  const openModal = () => window.dispatchEvent(new CustomEvent('open-strategy-modal'));
  
  // Fake countdown timer logic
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
    <section className="py-24 relative overflow-hidden bg-slate-950">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/40 via-slate-950 to-slate-950"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="max-w-5xl mx-auto bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
          
          {/* Glowing Border Effect */}
          <div className="absolute inset-0 border-2 border-transparent rounded-3xl bg-gradient-to-r from-primary-500/0 via-primary-500/30 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row items-center gap-10">
            
            {/* Left Content: FOMO & Copy */}
            <div className="flex-1 text-center lg:text-left space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-1.5 rounded-full text-sm font-bold animate-pulse mx-auto lg:mx-0">
                <Timer className="w-4 h-4" />
                <span>Teklif {timeLeft.m}:{timeLeft.s.toString().padStart(2, '0')} Dakika İçinde Bitiyor</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Yapay Zeka Trenini <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
                  Kaçırmadan Yakalayın!
                </span>
              </h2>

              <p className="text-slate-300 text-lg leading-relaxed">
                Yazılımı sizin adınıza biz kuruyoruz, teknik işlerle uğraşmıyorsunuz. 
                Kontenjanlar dolmadan ajans hesabınızı bugün oluşturun.
              </p>

              {/* Server Capacity Bar (FOMO) */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 max-w-md mx-auto lg:mx-0">
                 <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider">
                    <span className="text-slate-400 flex items-center gap-1"><Users className="w-3 h-3" /> Bölge Kontenjanı</span>
                    <span className="text-red-400 animate-pulse">%97 DOLU</span>
                 </div>
                 <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary-500 via-red-500 to-red-600 w-[97%] rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)] relative">
                        <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite] transform -skew-x-12"></div>
                    </div>
                 </div>
                 <p className="text-[10px] text-slate-500 mt-2 text-center lg:text-left">
                    * Türkiye sunucularında son <strong>3 kişilik</strong> yer kaldı.
                 </p>
              </div>

            </div>

            {/* Right Content: CTA Card */}
            <div className="w-full lg:w-auto flex flex-col items-center">
              
              <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-1 rounded-2xl shadow-2xl shadow-primary-900/40 w-full max-w-sm">
                <div className="bg-slate-900 rounded-xl p-6 text-center border border-slate-700/50">
                  
                  <div className="mb-6">
                     <span className="block text-slate-400 text-sm line-through mb-1">Normal Fiyat: $499/ay</span>
                     <div className="text-4xl md:text-5xl font-bold text-white mb-2">Ücretsiz</div>
                     <span className="text-primary-400 font-bold text-sm tracking-widest uppercase">7 Gün Boyunca Dene</span>
                  </div>

                  <button 
                    onClick={openModal}
                    className="w-full bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] flex items-center justify-center gap-2 transform hover:-translate-y-1 mb-4 group"
                  >
                    Hesabımı Oluştur <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {/* Trust Badges - No Credit Card */}
                  <div className="space-y-3 border-t border-slate-800 pt-4">
                    <div className="flex items-center gap-3 justify-center text-slate-300 text-xs font-medium">
                        <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                           <CreditCard className="w-3 h-3 text-slate-400" />
                           <span className="decoration-slate-500">Kredi Kartı Yok</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                           <ShieldCheck className="w-3 h-3 text-green-500" />
                           <span>İptal Garantisi</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500">
                       <Zap className="w-3 h-3 text-yellow-500 fill-current" />
                       <span>Kurulum 5 dakika sürer</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
      `}</style>
    </section>
  );
};

export default FomoCta;
