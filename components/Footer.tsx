
import React from 'react';
import { Cpu, Twitter, Linkedin, Github, Shield, MapPin, Phone, MessageCircle, Instagram, Globe, ArrowRight, Mail, CheckCircle2, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const openModal = () => window.dispatchEvent(new CustomEvent('open-strategy-modal'));
  const goToAdmin = () => window.dispatchEvent(new CustomEvent('navigate-admin'));

  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-900/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 p-2 rounded-xl shadow-lg shadow-primary-900/20">
                <Cpu className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Mortanas<span className="text-primary-500">.ai</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Geleceğin ajans modelini inşa ediyoruz. Yapay zeka destekli, tamamen beyaz etiketli (white-label) ve ölçeklenebilir altyapı sağlayıcısı.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Twitter, href: "https://twitter.com/mortanascompany" },
                { icon: Instagram, href: "https://instagram.com/mortanascompany" },
                { icon: Linkedin, href: "#" },
                { icon: Github, href: "#" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 hover:border-primary-500 transition-all duration-300 shadow-sm"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Ürün</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#features" className="hover:text-primary-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-primary-500 transition-colors"></span> Özellikler</a></li>
              <li><a href="#modules" className="hover:text-primary-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-primary-500 transition-colors"></span> Modüller</a></li>
              <li><a href="#pricing" className="hover:text-primary-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-primary-500 transition-colors"></span> Fiyatlandırma</a></li>
              <li><a href="#demo" className="hover:text-primary-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-primary-500 transition-colors"></span> Canlı Demo</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></span> Yeni Özellikler</a></li>
            </ul>
          </div>

          {/* Resources & Company */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Kurumsal</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Partner Programı</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2">Kariyer <span className="text-[10px] bg-primary-900/30 text-primary-400 px-1.5 py-0.5 rounded border border-primary-500/20 font-bold">ALIM VAR</span></a></li>
              <li><button onClick={openModal} className="hover:text-primary-400 transition-colors text-left">İletişim</button></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Gizlilik Politikası</a></li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
             <h4 className="text-white font-bold mb-6 text-lg">Bülten</h4>
             <p className="text-slate-400 text-sm mb-4 leading-relaxed">
               Yapay zeka trendlerini ve yeni özellikleri kaçırmayın. Spam yok, sadece değer var.
             </p>
             <form className="relative mb-8" onSubmit={(e) => e.preventDefault()}>
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="E-posta adresiniz" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-12 text-sm text-white focus:border-primary-500 focus:outline-none transition-colors placeholder:text-slate-600 shadow-inner"
                />
                <button className="absolute right-1.5 top-1.5 p-1.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors shadow-lg">
                  <ArrowRight className="w-4 h-4" />
                </button>
             </form>
             
             <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 shrink-0">
                     <MapPin className="w-4 h-4 text-primary-500" />
                   </div>
                   <span>London, UK & Ankara, TR</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 shrink-0">
                     <MessageCircle className="w-4 h-4 text-green-500" />
                   </div>
                   <a href="https://wa.me/447933681029" className="hover:text-white transition-colors">+44 7933 681029</a>
                </div>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="text-slate-500 text-sm flex items-center gap-1.5 text-center md:text-left">
             &copy; {new Date().getFullYear()} Mortanas AI. Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" /> for Agencies.
           </div>
           
           <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 shadow-sm">
                 <div className="relative">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="absolute inset-0 w-full h-full bg-green-500 rounded-full animate-ping opacity-75"></div>
                 </div>
                 <span>Tüm Sistemler Operasyonel</span>
              </div>
              
              <button onClick={goToAdmin} className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 transition-colors group">
                 <Shield className="w-3 h-3 group-hover:text-primary-500 transition-colors" /> Yönetici
              </button>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
