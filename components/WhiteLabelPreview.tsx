
import React, { useState } from 'react';
import { LayoutDashboard, Users, Settings, MessageSquare, BarChart3, Bell, Search, Menu, Crown, Check, Command, LogOut, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const WhiteLabelPreview: React.FC = () => {
  const { t } = useLanguage();
  const [agencyName, setAgencyName] = useState('Ajansın');
  const [brandColor, setBrandColor] = useState('#3b82f6');
  const [activeTab, setActiveTab] = useState('dashboard');

  const colors = [
    { hex: '#3b82f6', name: 'Royal Blue' },
    { hex: '#8b5cf6', name: 'Purple Power' },
    { hex: '#ef4444', name: 'Red Alert' },
    { hex: '#10b981', name: 'Emerald Green' },
    { hex: '#f59e0b', name: 'Golden Amber' },
    { hex: '#ec4899', name: 'Neon Pink' },
  ];

  // Helper to determine if a color is active
  const isActiveColor = (c: string) => brandColor === c;

  return (
    <section className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Ambient Background Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 -z-10"></div>
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 text-slate-300 px-5 py-2 rounded-full text-sm font-bold mb-8 backdrop-blur-sm animate-fade-in">
            <Crown className="w-4 h-4 text-yellow-500" />
            <span>White-Label Teknolojisi</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Sizin Markanız, <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Sizin Paneliniz.
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Ajans isminizi yazın, renginizi seçin ve sistemin nasıl tamamen size ait bir ürüne dönüştüğünü saniyeler içinde görün. Müşterileriniz Mortanas'ı asla görmez.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-7xl mx-auto">
          
          {/* LEFT COLUMN: Controls (Setup Wizard Style) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
               
               <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                 <Settings className="w-5 h-5 text-slate-400" />
                 Marka Ayarları
               </h3>

               {/* Input: Agency Name */}
               <div className="mb-8">
                 <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Ajans İsmi</label>
                 <div className="relative group">
                   <input 
                      type="text" 
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl py-4 px-5 text-white font-bold focus:outline-none focus:border-primary-500 transition-all group-hover:border-slate-700"
                      placeholder="Ajans İsminiz"
                      maxLength={18}
                   />
                   <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <Check className="w-5 h-5 text-green-500" />
                   </div>
                 </div>
               </div>

               {/* Input: Brand Color */}
               <div>
                 <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Marka Rengi</label>
                 <div className="grid grid-cols-6 gap-3">
                   {colors.map((c) => (
                     <button
                       key={c.hex}
                       onClick={() => setBrandColor(c.hex)}
                       className={`w-full aspect-square rounded-xl transition-all duration-300 relative group ${
                         isActiveColor(c.hex) ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-slate-900 z-10' : 'hover:scale-105 opacity-70 hover:opacity-100'
                       }`}
                       style={{ backgroundColor: c.hex }}
                       title={c.name}
                     >
                       {isActiveColor(c.hex) && (
                         <Check className="w-4 h-4 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-md" />
                       )}
                     </button>
                   ))}
                 </div>
               </div>

               {/* User Testimonial inside card */}
               <div className="mt-10 pt-8 border-t border-slate-800/50">
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                      CEO
                    </div>
                    <div>
                       <p className="text-xs text-slate-400 italic leading-relaxed mb-2">
                         "Müşterilerim panele girdiklerinde kendi yazılımım sanıyorlar. Bu, ajansımın değerini anında 10 katına çıkardı."
                       </p>
                       <p className="text-xs font-bold text-white">Ahmet K. - Dijital Ajans Sahibi</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Interactive Dashboard Preview */}
          <div className="lg:col-span-8 relative perspective-1000 group">
            {/* Background Glow behind dashboard */}
            <div 
              className="absolute inset-0 blur-3xl opacity-20 transition-colors duration-700 -z-10 transform translate-y-10 scale-95"
              style={{ backgroundColor: brandColor }}
            ></div>

            {/* The Dashboard Container - Rotated & Floating */}
            <div 
              className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden relative transform transition-all duration-700 md:rotate-y-[-5deg] md:rotate-x-[2deg] group-hover:rotate-0 group-hover:scale-[1.02] origin-center"
              style={{ boxShadow: `0 25px 50px -12px ${brandColor}15` }}
            >
               {/* Top Bar */}
               <div className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
                  <div className="flex items-center gap-4 w-1/3">
                     <Menu className="w-5 h-5 text-slate-500 cursor-pointer hover:text-white transition-colors" />
                     <div className="hidden md:flex items-center gap-2 text-slate-500 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-xs w-full max-w-[200px]">
                        <Search className="w-3 h-3" />
                        <span>Ara (Cmd + K)</span>
                     </div>
                  </div>
                  <div className="flex items-center justify-end gap-4 w-1/3">
                     <div className="relative">
                        <Bell className="w-5 h-5 text-slate-400 hover:text-white transition-colors cursor-pointer" />
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-900"></span>
                     </div>
                     <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-1.5 rounded-lg transition-colors">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border border-slate-500"></div>
                        <span className="text-xs font-bold text-slate-300 hidden sm:block">Admin</span>
                     </div>
                  </div>
               </div>

               <div className="flex h-[550px]">
                  {/* Sidebar */}
                  <div className="w-64 bg-slate-900 border-r border-slate-800 flex-col hidden md:flex transition-colors duration-500">
                     {/* Dynamic Brand Area */}
                     <div className="p-6 mb-2">
                        <div className="flex items-center gap-3">
                           <div 
                             className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold shadow-lg transition-all duration-500"
                             style={{ backgroundColor: brandColor }}
                           >
                              {agencyName.charAt(0).toUpperCase()}
                           </div>
                           <span className="font-bold text-white truncate tracking-tight">{agencyName}</span>
                        </div>
                     </div>

                     {/* Menu Items */}
                     <div className="px-3 space-y-1">
                        {[
                          { id: 'dashboard', icon: LayoutDashboard, label: 'Genel Bakış' },
                          { id: 'bots', icon: MessageSquare, label: 'AI Asistanlar' },
                          { id: 'users', icon: Users, label: 'Müşteriler' },
                          { id: 'analytics', icon: BarChart3, label: 'Analitik' },
                          { id: 'settings', icon: Settings, label: 'Ayarlar' },
                        ].map((item) => (
                           <button
                             key={item.id}
                             onClick={() => setActiveTab(item.id)}
                             className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden group/btn ${
                               activeTab === item.id ? 'text-white bg-slate-800' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                             }`}
                           >
                              {/* Active Indicator Line */}
                              {activeTab === item.id && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-500" style={{ backgroundColor: brandColor }}></div>
                              )}
                              <item.icon className={`w-4 h-4 transition-colors duration-300 ${activeTab === item.id ? '' : 'group-hover/btn:text-white'}`} style={{ color: activeTab === item.id ? brandColor : undefined }} />
                              {item.label}
                           </button>
                        ))}
                     </div>
                     
                     <div className="mt-auto p-4">
                        <button className="w-full flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-red-400 transition-colors px-2 py-2">
                           <LogOut className="w-3 h-3" /> Çıkış Yap
                        </button>
                     </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="flex-1 bg-slate-950 p-8 overflow-hidden relative">
                     {/* Floating Sparkles Effect on Brand Color Change */}
                     <div className="absolute top-0 right-0 p-8 pointer-events-none">
                        <Sparkles className="w-6 h-6 animate-pulse transition-colors duration-500" style={{ color: brandColor, opacity: 0.5 }} />
                     </div>

                     <div className="max-w-4xl mx-auto space-y-8">
                        
                        {/* Welcome Header */}
                        <div className="flex justify-between items-end">
                           <div>
                              <h3 className="text-2xl font-bold text-white mb-1">Hoşgeldiniz, Patron 👋</h3>
                              <p className="text-slate-500 text-sm">İşte {agencyName} ajansının bugünkü performansı.</p>
                           </div>
                           <button 
                             className="px-4 py-2 rounded-lg text-white text-sm font-bold shadow-lg transition-all duration-500 hover:opacity-90"
                             style={{ backgroundColor: brandColor }}
                           >
                             + Yeni Müşteri Ekle
                           </button>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-3 gap-4">
                           {[
                             { label: 'Toplam Gelir', val: '$12,450', change: '+%12' },
                             { label: 'Aktif Botlar', val: '142', change: '+5' },
                             { label: 'Mesaj Hacmi', val: '89.2k', change: '+%24' },
                           ].map((stat, idx) => (
                             <div key={idx} className="bg-slate-900 p-5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-300 group/card">
                                <div className="flex justify-between items-start mb-2">
                                   <span className="text-slate-500 text-xs font-bold uppercase">{stat.label}</span>
                                   <span className="text-green-400 text-xs font-mono bg-green-900/20 px-1.5 py-0.5 rounded border border-green-900/30">{stat.change}</span>
                                </div>
                                <div className="text-2xl font-bold text-white mb-3">{stat.val}</div>
                                {/* Mini Chart Bar */}
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                   <div 
                                      className="h-full rounded-full transition-all duration-700 ease-out" 
                                      style={{ width: `${60 + (idx * 15)}%`, backgroundColor: brandColor }}
                                   ></div>
                                </div>
                             </div>
                           ))}
                        </div>

                        {/* Main Chart Area (Mockup) */}
                        <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 relative overflow-hidden h-64 flex flex-col">
                           <div className="flex justify-between items-center mb-6">
                              <h4 className="font-bold text-white text-sm">Aylık Büyüme Grafiği</h4>
                              <div className="flex gap-2">
                                 <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                                 <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                              </div>
                           </div>
                           
                           {/* SVG Chart Line */}
                           <div className="flex-1 relative w-full">
                              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                                 <defs>
                                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                       <stop offset="0%" stopColor={brandColor} stopOpacity="0.3" />
                                       <stop offset="100%" stopColor={brandColor} stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                                 <path 
                                    d="M0,80 C20,70 30,90 50,40 C70,-10 80,50 100,20" 
                                    fill="none" 
                                    stroke={brandColor} 
                                    strokeWidth="2" 
                                    className="transition-all duration-700 ease-in-out"
                                    vectorEffect="non-scaling-stroke"
                                 />
                                 <path 
                                    d="M0,80 C20,70 30,90 50,40 C70,-10 80,50 100,20 V100 H0 Z" 
                                    fill="url(#chartGradient)" 
                                    className="transition-all duration-700 ease-in-out"
                                    style={{ opacity: 0.5 }}
                                 />
                              </svg>
                              
                              {/* Chart Tooltip simulation */}
                              <div className="absolute top-[20%] left-[50%] bg-slate-800 border border-slate-700 text-white text-xs px-2 py-1 rounded shadow-xl transform -translate-x-1/2">
                                 <span className="font-bold">$4,200</span>
                                 <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800 border-r border-b border-slate-700 transform rotate-45"></div>
                              </div>
                              <div className="absolute top-[38%] left-[50%] w-3 h-3 rounded-full border-2 border-slate-950 shadow-lg transition-colors duration-500 transform -translate-x-1/2 -translate-y-1/2 z-10" style={{ backgroundColor: brandColor }}></div>
                           </div>
                        </div>

                     </div>
                  </div>
               </div>
            </div>
            
            {/* Reflection/Shadow under the 3D element */}
            <div className="absolute -bottom-12 left-10 right-10 h-12 bg-black/40 blur-2xl rounded-[100%] transform scale-y-50"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhiteLabelPreview;
