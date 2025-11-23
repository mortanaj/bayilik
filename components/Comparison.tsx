
import React from 'react';
import { Check, X, Trophy, ShieldAlert, Coins } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section id="comparison" className="py-24 relative overflow-hidden">
      {/* Background Splashes */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Kârınızı <span className="text-red-500 line-through decoration-4 decoration-red-500/50">Lisanslara</span> Değil, <br />
            <span className="text-primary-400">Cebinize Saklayın</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Geleneksel otomasyon araçları (ManyChat, n8n, Zapier) müşteri sayınız arttıkça sizi cezalandırır. 
            Mortanas AI ise büyüdükçe maliyetinizi sabit tutar, kârınızı artırır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* The Old Way - Competitors */}
          <div className="bg-slate-900/50 rounded-3xl border border-slate-800 p-8 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 group">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50"></div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-300">Geleneksel Yöntem</h3>
                <p className="text-sm text-slate-500">ManyChat, n8n, Zapier vb.</p>
              </div>
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                <ShieldAlert className="w-6 h-6 text-red-500" />
              </div>
            </div>

            <ul className="space-y-6">
              <li className="flex items-start gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
                <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-lg">Kullanıcı Başına Ücret</strong>
                  <p className="text-sm text-slate-400">Her yeni müşteri veya alt kullanıcı için ayda $20-$70 arası lisans ödersiniz.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
                <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-lg">Markanızı Gizleyemezsiniz</strong>
                  <p className="text-sm text-slate-400">Müşterileriniz kullandığınız aracın markasını görür, "Powered by..." yazıları kaldırılmaz.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
                <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-lg">Karmaşık Node Yapıları</strong>
                  <p className="text-sm text-slate-400">Basit bir bot için bile yüzlerce kutucuğu birbirine bağlamak zorunda kalırsınız.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
                <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-lg">Ekstra İşlem Ücretleri</strong>
                  <p className="text-sm text-slate-400">Belirli bir mesaj sınırını aştığınızda faturanız katlanarak artar.</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 p-4 bg-red-900/10 rounded-xl border border-red-900/30 text-center">
               <p className="text-red-400 font-bold">Sonuç: Müşteri Arttıkça Kâr Düşer</p>
            </div>
          </div>

          {/* The New Way - Mortanas AI */}
          <div className="bg-slate-800/80 rounded-3xl border-2 border-primary-500 p-8 relative overflow-hidden shadow-2xl shadow-primary-900/30 transform md:-translate-y-4 md:scale-105 z-10">
            <div className="absolute top-4 right-4 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
              AJANSLARIN TERCİHİ
            </div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-white">Mortanas AI Modeli</h3>
                <p className="text-sm text-primary-300">Sizin Markanız, Sizin Kurallarınız</p>
              </div>
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center shadow-lg shadow-primary-600/40">
                <Trophy className="w-6 h-6 text-white" />
              </div>
            </div>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <strong className="block text-white text-lg">Tek Sabit Ücret</strong>
                  <p className="text-sm text-slate-300">Müşteri sayınız 5 de olsa, 500 de olsa ödediğiniz sunucu ücreti sabittir.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <strong className="block text-white text-lg">%100 White-Label</strong>
                  <p className="text-sm text-slate-300">Kendi logonuz, kendi domaininiz. Müşterileriniz Mortanas AI adını asla duymaz.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <strong className="block text-white text-lg">Hazır Şablonlar & No-Code</strong>
                  <p className="text-sm text-slate-300">Emlak, Otel, Klinik gibi sektörler için önceden eğitilmiş botları tek tıkla kurun.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <strong className="block text-white text-lg">Gelirin %100'ü Sizin</strong>
                  <p className="text-sm text-slate-300">Aracı komisyonu yok. Müşteriye kestiğiniz faturanın tamamı kasanıza girer.</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 p-4 bg-green-600 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform cursor-default border border-green-400">
               <p className="text-white font-bold flex items-center justify-center gap-2">
                 <Coins className="w-5 h-5" />
                 Sonuç: Sınırsız Büyüme, Maksimum Kâr
               </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Comparison;
