
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Aklınıza Takılan Sorular
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Sistemi kurarken veya müşterilerinize satarken karşılaşabileceğiniz en yaygın soruları sizin için derledik. Başka bir sorunuz varsa yapay zeka asistanımıza sorabilirsiniz.
            </p>
            <div className="bg-primary-900/20 p-6 rounded-2xl border border-primary-500/30">
              <h4 className="font-bold text-primary-300 mb-2">Hala emin değil misiniz?</h4>
              <p className="text-primary-200/70 text-sm mb-4">
                Strateji ekibimizle ücretsiz bir görüşme planlayın, iş modelinize uygun olup olmadığını birlikte değerlendirelim.
              </p>
              <a 
                href="https://mortanas.com/strategycall"
                className="inline-block bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-500 transition-colors text-sm shadow-lg shadow-primary-600/20"
              >
                Görüşme Planla
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={index} 
                className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                  openIndex === index 
                    ? 'border-primary-500/50 bg-slate-800/50' 
                    : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className={`font-bold text-lg ${openIndex === index ? 'text-primary-400' : 'text-slate-200'}`}>
                    {faq.q}
                  </span>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-primary-400 shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 pt-0 text-slate-400 leading-relaxed border-t border-slate-700/50 mt-2 pt-4">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
