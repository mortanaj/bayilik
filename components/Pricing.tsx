
import React from 'react';
import { getPricingTiers } from '../constants';
import { CheckCircle, Server, HelpCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Pricing: React.FC = () => {
  const { lang } = useLanguage();
  const pricingTiers = getPricingTiers(lang);
  const openModal = () => window.dispatchEvent(new CustomEvent('open-strategy-modal'));

  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sadece Sunucu ve Bakım Maliyeti
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto">
            Yazılım için binlerce dolar ödemeyin. Biz size sistemi ücretsiz kuruyoruz. 
            Aşağıdaki fiyatlar sadece sistemin ayakta kalması için gereken <span className="font-bold text-white">Sunucu Barındırma, Güvenlik ve 7/24 Teknik Destek</span> hizmet bedelidir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {pricingTiers.map((tier, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-8 transition-all duration-300 flex flex-col ${
                tier.highlighted 
                  ? 'bg-slate-800 shadow-2xl shadow-primary-900/20 border-2 border-primary-500 scale-105 z-10' 
                  : 'bg-slate-800/50 backdrop-blur-sm shadow-lg border border-slate-700 hover:border-primary-500/30'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-sm font-bold px-4 py-1 rounded-full shadow-md border border-primary-400">
                  EN ÇOK TERCİH EDİLEN
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                <p className="text-slate-400 mt-2 text-sm h-10">{tier.description}</p>
              </div>
              
              <div className="mb-8 pb-8 border-b border-slate-700">
                 <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                 {tier.price !== "Ücretsiz Dene" && <span className="text-slate-500 text-sm font-medium"> /ay (Sunucu Gideri)</span>}
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle className="w-5 h-5 text-primary-400 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={openModal}
                className={`w-full py-3 rounded-xl font-bold text-center transition-all ${
                  tier.highlighted 
                    ? 'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-600/20' 
                    : 'bg-slate-700 text-white hover:bg-slate-600 border border-slate-600'
                }`}
              >
                {tier.price === "Ücretsiz Dene" ? "7 Gün Ücretsiz Başla" : "Sunucuyu Başlat"}
              </button>
            </div>
          ))}
        </div>

        <div className="bg-blue-900/20 border border-blue-800/50 rounded-2xl p-6 flex items-start gap-4 max-w-4xl mx-auto backdrop-blur-md">
           <div className="bg-blue-900/50 p-2 rounded-full shrink-0 border border-blue-700">
             <Server className="w-6 h-6 text-blue-400" />
           </div>
           <div>
             <h4 className="text-lg font-bold text-blue-300 mb-1">Bu Ücret Neyi Kapsıyor?</h4>
             <p className="text-blue-200/70 text-sm leading-relaxed">
               Mortanas AI yazılımı size <strong>ücretsiz</strong> verilmiştir. Ödediğiniz tutar, SaaS platformunuzun bulut sunucu kirası, SSL güvenlik sertifikaları, veritabanı yedeklemeleri ve teknik ekibimizin 7/24 sisteminizi izlemesi içindir.
             </p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
