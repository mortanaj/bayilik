
import React, { useState } from 'react';
import { Play, BookOpen, Lightbulb, Clock, Users, Star, BarChart, CheckCircle2, X } from 'lucide-react';

const COURSES = [
  {
    id: 1,
    title: "Platform Temelleri & Kurulum",
    desc: "Ajans hesabınızı yapılandırın, DNS ayarlarını yapın ve ilk müşterinizi sisteme ekleyin.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop",
    level: "Başlangıç",
    duration: "45 Dakika",
    rating: 4.9,
    students: "1.2k",
    lessons: 5,
    tags: ["Kurulum", "DNS"]
  },
  {
    id: 2,
    title: "AI Agent Prompt Mühendisliği",
    desc: "Müşterileriniz için insan gibi konuşan, satış odaklı ve ikna edici botlar tasarlayın.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop",
    level: "Orta Seviye",
    duration: "2.5 Saat",
    rating: 5.0,
    students: "850",
    lessons: 12,
    tags: ["Prompt", "ChatGPT"]
  },
  {
    id: 3,
    title: "White-Label Marka Yönetimi",
    desc: "Sistemi tamamen kendi markanızla giydirin. Logo, renk ve domain optimizasyonu.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000&auto=format&fit=crop",
    level: "İleri Seviye",
    duration: "1 Saat",
    rating: 4.8,
    students: "2.1k",
    lessons: 8,
    tags: ["Branding", "Tasarım"]
  },
  {
    id: 4,
    title: "Satış & Ajans Büyütme",
    desc: "Bu hizmeti otellere, emlakçılara ve kliniklere nasıl yüksek fiyattan satarsınız?",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop",
    level: "Uzman",
    duration: "3 Saat",
    rating: 4.9,
    students: "3.4k",
    lessons: 15,
    tags: ["Pazarlama", "Satış"]
  }
];

const VideoAcademy: React.FC = () => {
  const [activeCourse, setActiveCourse] = useState<typeof COURSES[0] | null>(null);

  return (
    <section id="academy" className="py-24 relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-[120px]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              <BookOpen className="w-4 h-4" />
              <span>Mortanas AI Akademi</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Sistemi Ustalıkla <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Yönetmeyi Öğrenin</span>
            </h2>
            <p className="text-slate-400 text-lg">
              Sadece bir yazılım değil, bir iş modeli sunuyoruz. Sıfırdan başlayıp profesyonel bir SaaS ajansı kurmanız için gereken tüm eğitimler burada.
            </p>
          </div>
          
          <div className="hidden md:block">
             <a href="https://mortanas.com/strategycall" className="flex items-center gap-2 text-white font-semibold hover:text-primary-400 transition-colors group">
                Tüm Eğitim Kataloğu <span className="group-hover:translate-x-1 transition-transform">→</span>
             </a>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <div 
              key={course.id} 
              className="group bg-slate-900 rounded-2xl border border-slate-800 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-900/20 flex flex-col overflow-hidden cursor-pointer relative"
              onClick={() => setActiveCourse(course)}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/60 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-xl transform scale-50 group-hover:scale-100 transition-all duration-300">
                    <Play className="w-6 h-6 text-orange-600 ml-1 fill-current" />
                  </div>
                </div>
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
                  <BarChart className="w-3 h-3 text-orange-400" />
                  {course.level}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    {course.rating}
                  </div>
                  <span className="text-slate-600 text-xs">•</span>
                  <div className="text-slate-500 text-xs flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {course.students} Öğrenci
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-orange-400 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                  {course.desc}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-medium text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {course.lessons} Ders
                  </div>
                </div>
              </div>
              
              {/* Progress Bar (Fake) */}
              <div className="h-1 w-full bg-slate-800">
                <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 w-0 group-hover:w-full transition-all duration-1000 ease-out"></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bottom */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 bg-slate-900/50 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
               <CheckCircle2 className="w-6 h-6 text-green-400" />
             </div>
             <div>
               <h4 className="text-white font-bold">Sertifikalı Ajans Programı</h4>
               <p className="text-slate-400 text-sm">Eğitimleri tamamlayın, "Mortanas AI Partner" sertifikası kazanın.</p>
             </div>
           </div>
           <div className="h-8 w-[1px] bg-slate-700 hidden md:block"></div>
           <a 
             href="https://mortanas.com/strategycall" 
             className="bg-white text-slate-900 hover:bg-slate-200 px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-white/10"
           >
             Eğitime Ücretsiz Başla
           </a>
        </div>
      </div>

      {/* Video Modal */}
      {activeCourse && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 w-full max-w-4xl rounded-2xl border border-slate-700 overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                <Play className="w-4 h-4 text-orange-500 fill-current" />
                {activeCourse.title}
              </h3>
              <button 
                onClick={() => setActiveCourse(null)}
                className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="aspect-video bg-black relative">
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-400 text-sm">Ders İçeriği Yükleniyor...</p>
                    <p className="text-slate-600 text-xs mt-2">(Demo Modu: Gerçek video bağlantısı eklenecek)</p>
                  </div>
               </div>
            </div>
            <div className="p-6 bg-slate-800/50 overflow-y-auto">
              <h4 className="text-white font-bold mb-2">Ders Hakkında</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{activeCourse.desc}</p>
              <div className="flex gap-2 mt-4">
                {activeCourse.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase font-bold bg-slate-700 text-slate-300 px-2 py-1 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoAcademy;
