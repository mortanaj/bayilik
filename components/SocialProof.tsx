
import React, { useState, useEffect } from 'react';
import { User, CheckCircle2, MapPin } from 'lucide-react';

const NOTIFICATIONS = [
  { name: "Ahmet K.", city: "İstanbul", action: "Agency Paketine geçti", time: "2 dakika önce" },
  { name: "Selin Y.", city: "İzmir", action: "Ücretsiz deneme başlattı", time: "Az önce" },
  { name: "Dijital Ajans", city: "Ankara", action: "Sunucu kurulumunu tamamladı", time: "5 dakika önce" },
  { name: "Caner B.", city: "Bursa", action: "Emlak Modülünü aktifleştirdi", time: "1 dakika önce" },
  { name: "Global Medya", city: "Londra", action: "SaaS altyapısını kurdu", time: "Az önce" },
];

const SocialProof: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Initial delay
    const initTimeout = setTimeout(() => setIsVisible(true), 3000);

    // Cycle notifications
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
        setIsVisible(true);
      }, 1000); // Wait for fade out before changing data
    }, 8000); // Show every 8 seconds

    return () => {
      clearTimeout(initTimeout);
      clearInterval(interval);
    };
  }, []);

  const current = NOTIFICATIONS[currentIndex];

  return (
    <div 
      className={`fixed bottom-4 left-4 z-50 max-w-xs w-full transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      <div className="bg-slate-800 border border-slate-700 shadow-2xl shadow-black/50 rounded-xl p-4 flex items-start gap-3 relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 left-0 w-1 h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
        
        <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center shrink-0 border border-slate-600">
          <User className="w-5 h-5 text-slate-300" />
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-white text-sm">{current.name}</span>
            <span className="text-xs text-slate-400 flex items-center gap-0.5">
              <MapPin className="w-3 h-3" /> {current.city}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-tight mb-1">
            {current.action}
          </p>
          <div className="flex items-center gap-1 text-[10px] text-green-400 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            {current.time}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProof;
