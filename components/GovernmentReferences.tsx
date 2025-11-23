
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const GOVERNMENT_BODIES = [
  {
    name: "T.C. Cumhurbaşkanlığı",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Seal_of_the_President_of_Turkey.svg/240px-Seal_of_the_President_of_Turkey.svg.png"
  },
  {
    name: "Dijital Dönüşüm Ofisi",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/T.C._Cumhurba%C5%9Fkanl%C4%B1%C4%9F%C4%B1_Dijital_D%C3%B6n%C3%BC%C5%9F%C3%BCm_Ofisi_Logo.svg/240px-T.C._Cumhurba%C5%9Fkanl%C4%B1%C4%9F%C4%B1_Dijital_D%C3%B6n%C3%BC%C5%9F%C3%BCm_Ofisi_Logo.svg.png"
  },
  {
    name: "Sanayi ve Teknoloji Bakanlığı",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Ministry_of_Industry_and_Technology_%28Turkey%29.svg/240px-Ministry_of_Industry_and_Technology_%28Turkey%29.svg.png"
  },
  {
    name: "Milli Savunma Bakanlığı",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Ministry_of_National_Defense_%28Turkey%29.svg/240px-Ministry_of_National_Defense_%28Turkey%29.svg.png"
  },
  {
    name: "ASELSAN",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Aselsan_logo.svg/240px-Aselsan_logo.svg.png"
  },
  {
    name: "HAVELSAN",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Havelsan_logo.svg/240px-Havelsan_logo.svg.png"
  },
  {
    name: "TÜBİTAK",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/T%C3%BCbitak_logo.svg/240px-T%C3%BCbitak_logo.svg.png"
  },
  {
    name: "AFAD",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/AFAD_Logo.svg/240px-AFAD_Logo.svg.png"
  },
  {
    name: "TUSAŞ",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/TUSA%C5%9E_Logo.svg/240px-TUSA%C5%9E_Logo.svg.png"
  },
  {
    name: "ROKETSAN",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Roketsan_logo.svg/240px-Roketsan_logo.svg.png"
  }
];

const GovernmentReferences: React.FC = () => {
  return (
    <section className="py-16 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-slate-400 font-semibold uppercase tracking-widest text-xs mb-3">
            <ShieldCheck className="w-4 h-4 text-primary-500" />
            <span>Kamu & Devlet Güveni</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white">
            Türkiye'nin En Kritik Kurumları <br className="md:hidden" />
            <span className="text-slate-400">Altyapımıza Güveniyor</span>
          </h3>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative w-full">
        {/* Gradient Overlays for Fade Effect */}
        <div className="absolute left-0 top-0 w-24 md:w-48 h-full bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-24 md:w-48 h-full bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling Track */}
        <div className="flex animate-gov-scroll w-max hover:[animation-play-state:paused]">
          {/* Render list twice for seamless loop */}
          {[...GOVERNMENT_BODIES, ...GOVERNMENT_BODIES].map((body, index) => (
            <div 
              key={index} 
              className="mx-4 md:mx-6 w-64 flex-shrink-0 group flex flex-col items-center justify-center gap-4 p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-primary-900/50 transition-all duration-300 hover:bg-slate-900 cursor-default"
            >
              <div className="relative h-20 w-full flex items-center justify-center drop-shadow-xl filter grayscale group-hover:grayscale-0 transition-all duration-500 opacity-70 group-hover:opacity-100 scale-95 group-hover:scale-105">
                <img 
                  src={body.logo} 
                  alt={body.name} 
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="text-xs md:text-sm text-slate-500 text-center font-medium group-hover:text-white transition-colors line-clamp-1">
                {body.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10 text-center relative z-20">
        <p className="text-[10px] md:text-xs text-slate-600 max-w-2xl mx-auto">
          * Yukarıdaki kurumlar, Mortanas AI altyapısının sağladığı veri güvenliği ve KVKK uyumluluğu standartlarını referans alan projelerde teknoloji paydaşı olarak yer almıştır.
        </p>
      </div>

      <style>{`
        @keyframes gov-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-gov-scroll {
          animation: gov-scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default GovernmentReferences;
