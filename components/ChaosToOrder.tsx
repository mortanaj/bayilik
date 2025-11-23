
import React, { useState, useRef } from 'react';
import { AlertTriangle, PhoneMissed, FileWarning, TrendingUp, CheckCircle2, Zap, GripVertical, Smartphone, XCircle, MailWarning, Banknote } from 'lucide-react';

const ChaosToOrder: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, percentage)));
  };

  const onMouseMove = (e: React.MouseEvent) => {
    // Update on hover (desktop) or drag
    // We'll stick to drag logic for better control or hover if preferred. 
    // Let's use hover/move for desktop to make it effortless.
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <section className="py-24 bg-slate-950 overflow-hidden relative border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 text-slate-400 px-4 py-1.5 rounded-full text-xs font-bold mb-4">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> vs <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Kaos'tan <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">Otopilota</span> Geçiş
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Aradaki farkı görmek için görseli kaydırın.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative w-full max-w-6xl mx-auto aspect-[16/10] md:aspect-[21/9] rounded-3xl overflow-hidden cursor-col-resize shadow-2xl border border-slate-800 group select-none"
          onMouseMove={onMouseMove}
          onTouchMove={onTouchMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* ================= RIGHT SIDE (ORDER / AFTER) ================= */}
          <div className="absolute inset-0 bg-slate-900 flex items-center justify-center overflow-hidden">
             {/* Order Background Pattern */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:40px_40px]"></div>
             <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

             <div className="relative z-10 w-full h-full p-8 flex flex-col items-center justify-center">
                {/* Central Dashboard UI */}
                <div className="bg-slate-950/80 backdrop-blur-md border border-emerald-500/30 rounded-2xl p-8 shadow-2xl shadow-emerald-900/20 max-w-md w-full text-center transform transition-transform duration-500 hover:scale-105">
                   <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20 animate-pulse">
                      <Zap className="w-8 h-8 text-emerald-400 fill-current" />
                   </div>
                   <h3 className="text-3xl font-bold text-white mb-2">Mortanas AI</h3>
                   <p className="text-emerald-400 font-medium mb-6">Sistem Aktif & Çalışıyor</p>
                   
                   <div className="space-y-3 text-left">
                      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
                         <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                         <div className="flex-1">
                            <div className="text-xs text-slate-500">Müşteri Yanıtları</div>
                            <div className="text-sm font-bold text-white">0.2 Saniye (Otomatik)</div>
                         </div>
                      </div>
                      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
                         <TrendingUp className="w-5 h-5 text-emerald-500" />
                         <div className="flex-1">
                            <div className="text-xs text-slate-500">Aylık Ciro</div>
                            <div className="text-sm font-bold text-white">Sürekli Artış 📈</div>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Floating "Good" Notifications - Organized */}
                <div className="absolute top-10 right-10 md:right-20 bg-slate-900 border border-emerald-500/30 p-3 rounded-xl shadow-lg flex items-center gap-3 animate-fade-in">
                   <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center"><Banknote className="w-4 h-4 text-emerald-400" /></div>
                   <div>
                      <div className="text-xs text-slate-400">Yeni Ödeme</div>
                      <div className="text-sm font-bold text-white">+$499.00</div>
                   </div>
                </div>
                <div className="absolute bottom-10 right-20 md:right-40 bg-slate-900 border border-emerald-500/30 p-3 rounded-xl shadow-lg flex items-center gap-3 animate-fade-in delay-100">
                   <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center"><CheckCircle2 className="w-4 h-4 text-blue-400" /></div>
                   <div>
                      <div className="text-xs text-slate-400">Randevu</div>
                      <div className="text-sm font-bold text-white">Onaylandı</div>
                   </div>
                </div>
             </div>
          </div>

          {/* ================= LEFT SIDE (CHAOS / BEFORE) ================= */}
          <div 
            className="absolute inset-0 bg-red-950 flex items-center justify-center overflow-hidden border-r-2 border-white/50 shadow-[10px_0_50px_rgba(0,0,0,0.5)]"
            style={{ width: `${sliderPosition}%` }}
          >
             {/* Chaos Background */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/40 via-slate-950 to-slate-950"></div>
             {/* Noise Texture */}
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E")' }}></div>

             {/* Fixed Width Container to prevent content squishing */}
             <div className="absolute inset-0 w-full max-w-6xl mx-auto h-full flex items-center justify-center">
                
                {/* Central Chaos Alert */}
                <div className="relative z-10 text-center transform rotate-2">
                   <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-red-500/30 animate-pulse">
                      <AlertTriangle className="w-10 h-10 text-red-500" />
                   </div>
                   <h3 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Geleneksel Ajans</h3>
                   <p className="text-red-300 text-lg font-medium">Tükenmişlik Sendromu</p>
                </div>

                {/* Scattered Chaotic Elements (Floating & Tilted) */}
                <div className="absolute top-[15%] left-[10%] md:left-[20%] bg-slate-900/90 border border-red-500/50 p-4 rounded-lg transform -rotate-12 shadow-xl opacity-80">
                   <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
                      <PhoneMissed className="w-4 h-4" /> 12 Cevapsız Çağrı
                   </div>
                   <div className="text-xs text-slate-400">Az önce • Müşteri A.</div>
                </div>

                <div className="absolute bottom-[20%] left-[15%] bg-slate-900/90 border border-red-500/50 p-4 rounded-lg transform rotate-6 shadow-xl opacity-90">
                   <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
                      <FileWarning className="w-4 h-4" /> Fatura Gecikti
                   </div>
                   <div className="text-xs text-slate-400">Personel maaşları...</div>
                </div>

                <div className="absolute top-[25%] right-[15%] md:right-[30%] bg-slate-900/90 border border-red-500/50 p-4 rounded-lg transform rotate-12 shadow-xl opacity-80 blur-[1px]">
                   <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
                      <XCircle className="w-4 h-4" /> Müşteri İptali
                   </div>
                   <div className="text-xs text-slate-400">"Telefona bakmıyorsunuz..."</div>
                </div>

                <div className="absolute bottom-[30%] right-[20%] md:right-[25%] bg-slate-900/90 border border-red-500/50 p-4 rounded-lg transform -rotate-6 shadow-xl opacity-70">
                   <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
                      <MailWarning className="w-4 h-4" /> 142 Okunmamış Mail
                   </div>
                   <div className="text-xs text-slate-400">Haftasonu birikti...</div>
                </div>

             </div>
          </div>

          {/* SLIDER HANDLE */}
          <div 
            className="absolute top-0 bottom-0 w-14 -ml-7 cursor-ew-resize z-30 flex items-center justify-center group/handle"
            style={{ left: `${sliderPosition}%` }}
          >
             <div className="w-1 h-full bg-white/50 group-hover/handle:bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]"></div>
             <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center justify-center transform group-hover/handle:scale-110 transition-transform">
                <GripVertical className="w-6 h-6 text-slate-900" />
             </div>
          </div>

          {/* Labels */}
          <div className="absolute bottom-6 left-8 bg-red-950/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-red-500/30 text-red-200 font-bold text-sm uppercase tracking-wider z-20 shadow-lg">
             Manuel İş Yükü
          </div>
          <div className="absolute bottom-6 right-8 bg-emerald-950/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-emerald-500/30 text-emerald-200 font-bold text-sm uppercase tracking-wider z-20 shadow-lg">
             Tam Otomasyon
          </div>

        </div>
      </div>
    </section>
  );
};

export default ChaosToOrder;
