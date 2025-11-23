
import React from 'react';
import { Briefcase, RefreshCcw, TrendingUp, CheckCircle2 } from 'lucide-react';

const RevenueModels: React.FC = () => {
  return (
    <section id="revenue" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-green-900/30 text-green-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-green-800/50 backdrop-blur-sm">
            GELİR MODELİ
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            3 Farklı Yoldan <span className="text-green-400">Gelir Elde Edin</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Sadece bir yazılım değil, tam teşekküllü bir iş modeli sunuyoruz. Mortanas AI ile ajansınızın nasıl para kazanacağını aşağıda özetledik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Model 1 */}
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 hover:border-green-500/50 hover:bg-slate-800 transition-all duration-300 group relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform"></div>
            <div className="w-14 h-14 bg-slate-900 rounded-xl shadow-lg flex items-center justify-center mb-6 relative z-10 border border-slate-700">
              <Briefcase className="w-7 h-7 text-slate-200" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">1. Otomasyon Kurulumu</h3>
            <p className="text-slate-400 text-sm mb-6">
              Müşterilerinize "AI Chatbot Kurulumu" adı altında tek seferlik yüksek bedelli faturalar kesin.
            </p>
            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700 shadow-sm">
              <div className="text-xs text-slate-500 mb-1">Örnek Kazanç</div>
              <div className="font-bold text-green-400 text-2xl">₺10.000 - ₺50.000</div>
              <div className="text-xs text-slate-500">tek seferlik / müşteri başı</div>
            </div>
          </div>

          {/* Model 2 */}
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-8 border border-primary-900/50 hover:border-primary-500 hover:shadow-2xl hover:shadow-primary-900/20 transition-all duration-300 group relative overflow-hidden text-white transform md:-translate-y-4 ring-1 ring-primary-500/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/20 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform"></div>
            <div className="w-14 h-14 bg-slate-800 rounded-xl shadow-lg flex items-center justify-center mb-6 relative z-10 border border-primary-500/30">
              <RefreshCcw className="w-7 h-7 text-primary-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">2. Aylık Abonelik</h3>
            <p className="text-slate-400 text-sm mb-6">
              Bakım, barındırma ve yönetim bedeli adı altında müşterilerinizi kendi belirlediğiniz fiyattan abone yapın.
            </p>
            <div className="bg-slate-950/50 p-4 rounded-lg border border-primary-900/50 shadow-sm">
              <div className="text-xs text-slate-500 mb-1">Örnek Kazanç</div>
              <div className="font-bold text-primary-400 text-2xl">₺2.000 - ₺10.000</div>
              <div className="text-xs text-slate-500">aylık / müşteri başı</div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-green-400 font-medium">
              <CheckCircle2 className="w-4 h-4" /> En Sürdürülebilir Model
            </div>
          </div>

          {/* Model 3 */}
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 group relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform"></div>
            <div className="w-14 h-14 bg-slate-900 rounded-xl shadow-lg flex items-center justify-center mb-6 relative z-10 border border-slate-700">
              <TrendingUp className="w-7 h-7 text-slate-200" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">3. Kullanım Kârı (Re-Billing)</h3>
            <p className="text-slate-400 text-sm mb-6">
              Mesaj başına maliyetin üzerine kâr marjınızı ekleyin. Müşteri botu kullandıkça siz uyurken bile para kazanın.
            </p>
            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700 shadow-sm">
              <div className="text-xs text-slate-500 mb-1">Örnek Kazanç</div>
              <div className="font-bold text-blue-400 text-2xl">%20 - %100 Kâr</div>
              <div className="text-xs text-slate-500">her mesaj işleminden</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevenueModels;
