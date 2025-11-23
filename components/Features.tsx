
import React from 'react';
import { getFeatures } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Features: React.FC = () => {
  const { lang } = useLanguage();
  const features = getFeatures(lang);

  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Teknik Ekibiniz Biziz, <br className="hidden md:block" />
            <span className="text-primary-400">Patron Sizsiniz</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Kodlama, sunucu yönetimi veya API entegrasyonlarıyla vakit kaybetmeyin. Biz arka planda teknik altyapıyı yönetirken, siz markanızı büyütmeye odaklanın.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-slate-700 hover:shadow-primary-900/20 hover:border-primary-500/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors border border-slate-700 group-hover:border-primary-500">
                <feature.icon className="w-7 h-7 text-primary-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
