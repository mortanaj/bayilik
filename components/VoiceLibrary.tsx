
import React, { useState } from 'react';
import { Play, Pause, Mic, Globe } from 'lucide-react';

const VOICES = [
  { id: 1, lang: 'Türkçe', name: 'Selin - Kurumsal', flag: '🇹🇷', type: 'Professional' },
  { id: 2, lang: 'English', name: 'James - Energetic', flag: '🇺🇸', type: 'Sales' },
  { id: 3, lang: 'Deutsch', name: 'Hans - Formal', flag: '🇩🇪', type: 'Support' },
  { id: 4, lang: 'Français', name: 'Marie - Soft', flag: '🇫🇷', type: 'Booking' },
  { id: 5, lang: 'العربية', name: 'Omar - Serious', flag: '🇸🇦', type: 'Consulting' },
  { id: 6, lang: 'Español', name: 'Sofia - Friendly', flag: '🇪🇸', type: 'Reception' },
];

const VoiceLibrary: React.FC = () => {
  const [playingId, setPlayingId] = useState<number | null>(null);

  const togglePlay = (id: number) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
      // Simulate playing duration then stop
      setTimeout(() => {
        setPlayingId((current) => (current === id ? null : current));
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-slate-900 border-y border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-900/20 border border-purple-500/30 text-purple-300 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
            <Globe className="w-4 h-4" />
            <span>Global Ses Kütüphanesi</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Her Dilde <span className="text-purple-400">Doğal Konuşma</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Yapay zeka asistanlarınız 95+ dili ve aksanı ana dili gibi konuşur. Aşağıdaki demoları dinleyerek kaliteyi test edin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {VOICES.map((voice) => (
            <div 
              key={voice.id}
              className={`p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                playingId === voice.id 
                  ? 'bg-slate-800 border-purple-500 shadow-lg shadow-purple-900/20' 
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start mb-6 relative z-10">
                 <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-2xl border border-slate-700 shadow-inner">
                       {voice.flag}
                    </div>
                    <div>
                       <h4 className="font-bold text-white text-sm">{voice.name}</h4>
                       <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 mt-1 inline-block">
                         {voice.type}
                       </span>
                    </div>
                 </div>
                 <button
                   onClick={() => togglePlay(voice.id)}
                   className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                     playingId === voice.id 
                       ? 'bg-purple-600 text-white animate-pulse' 
                       : 'bg-slate-800 text-purple-400 hover:bg-purple-600 hover:text-white'
                   }`}
                 >
                   {playingId === voice.id ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                 </button>
              </div>

              {/* Waveform Visualization */}
              <div className="flex items-center justify-center gap-1 h-8 relative z-10">
                 {[...Array(15)].map((_, i) => (
                   <div 
                     key={i}
                     className={`w-1 bg-purple-500 rounded-full transition-all duration-300 ${
                       playingId === voice.id ? 'animate-music-bar opacity-100' : 'h-1 opacity-30'
                     }`}
                     style={{
                       height: playingId === voice.id ? undefined : '10%',
                       animationDelay: `${i * 0.1}s`
                     }}
                   ></div>
                 ))}
              </div>

              {/* Background Pulse */}
              {playingId === voice.id && (
                 <div className="absolute inset-0 bg-purple-600/5 animate-pulse pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>
        
        <p className="text-center text-xs text-slate-500 mt-8 italic">
          * Ses örnekleri temsilidir. Panel üzerinden 100'den fazla sese erişebilirsiniz.
        </p>
      </div>
    </section>
  );
};

export default VoiceLibrary;
