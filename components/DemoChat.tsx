
import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Bot, User, Sparkles, MessageCircle, X, Minimize2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface LeadData {
  name: string;
  email: string;
  initialMessage: string;
}

const DemoChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Merhaba! Ben Mortanas AI asistanı. Size yardımcı olabilmem için sorularınızı yanıtlamaya hazırım.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Lead Capture State: 0=Init, 1=AskName, 2=AskEmail, 3=Ready
  const [chatStep, setChatStep] = useState<number>(0);
  const [leadData, setLeadData] = useState<LeadData>({ name: '', email: '', initialMessage: '' });

  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "Komisyon alıyor musunuz?",
    "Kurulum ne kadar sürer?",
    "Kendi API anahtarımı kullanabilir miyim?",
    "Hangi sektörler var?"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const saveLeadToAdmin = (data: LeadData) => {
    try {
      const newLead = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        phone: '-', // Chat üzerinden alınmadı
        agencyName: 'Chat Ziyaretçisi',
        message: `Chat Başlangıç Sorusu: ${data.initialMessage}`,
        date: new Date().toLocaleString('tr-TR'),
        status: 'Chat Lead'
      };

      const existingLeads = JSON.parse(localStorage.getItem('mortanas_leads') || '[]');
      localStorage.setItem('mortanas_leads', JSON.stringify([newLead, ...existingLeads]));
      // Trigger custom event to update admin panel if open
      window.dispatchEvent(new CustomEvent('lead-updated'));
    } catch (error) {
      console.error("Lead kaydetme hatası:", error);
    }
  };

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    // Add user message to UI
    const userMessage: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // --- LEAD CAPTURE FLOW ---
    
    if (chatStep === 0) {
      // Step 0: User sent their first real question/intent
      setLeadData(prev => ({ ...prev, initialMessage: textToSend }));
      setIsLoading(true);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          role: 'model', 
          text: "Memnuniyetle yardımcı olurum. Size daha iyi hitap edebilmem için isminizi öğrenebilir miyim?" 
        }]);
        setChatStep(1);
        setIsLoading(false);
      }, 600);
      return;
    }

    if (chatStep === 1) {
      // Step 1: User sent their Name
      setLeadData(prev => ({ ...prev, name: textToSend }));
      setIsLoading(true);

      setTimeout(() => {
        setMessages(prev => [...prev, { 
          role: 'model', 
          text: `Teşekkürler ${textToSend}. İletişimde kalabilmemiz için e-posta adresinizi de paylaşabilir misiniz?` 
        }]);
        setChatStep(2);
        setIsLoading(false);
      }, 600);
      return;
    }

    if (chatStep === 2) {
      // Step 2: User sent their Email
      const finalLeadData = { ...leadData, email: textToSend };
      setLeadData(finalLeadData);
      setIsLoading(true);

      // Save to Admin Panel (LocalStorage)
      saveLeadToAdmin(finalLeadData);

      // Transition message
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "Bilgilerinizi aldım, teşekkürler. Şimdi sorunuza dönüyorum..." 
      }]);

      // Now actually ask Gemini the INITIAL question
      setChatStep(3); // Ready mode
      
      try {
        // We construct a clean history for Gemini so it doesn't get confused by the name/email collection flow
        // Context: System Instruction + Initial User Query
        const cleanHistory: ChatMessage[] = [
            { role: 'model', text: 'Merhaba, ben Mortanas AI asistanı.' }
        ];

        const responseText = await sendMessageToGemini(cleanHistory, finalLeadData.initialMessage);
        
        setMessages(prev => [...prev, { role: 'model', text: responseText || "Bir hata oluştu." }]);
      } catch (error) {
        setMessages(prev => [...prev, { role: 'model', text: "Üzgünüm, bir bağlantı hatası oluştu." }]);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // --- NORMAL CHAT FLOW (Step 3+) ---
    if (chatStep === 3) {
      setIsLoading(true);
      
      // Filter out the lead capture steps from history to keep context clean for the LLM
      // We map the UI messages to API history, but strictly speaking, 
      // we could just pass the whole thing. For better quality, let's pass the whole thing
      // so the LLM knows the user's name if mentioned.
      
      const historyForAi = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const responseText = await sendMessageToGemini(historyForAi, textToSend);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText || "Bir hata oluştu." }]);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Widget Container */}
      <div 
        className={`fixed bottom-24 right-4 md:right-8 z-[60] w-[350px] sm:w-[380px] h-[500px] max-h-[70vh] bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right font-sans ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 translate-y-10 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-primary-900/80 p-4 border-b border-primary-500/20 flex items-center justify-between backdrop-blur-md">
           <div className="flex items-center gap-3">
             <div className="w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center relative shadow-inner border border-white/10">
               <Bot className="w-5 h-5 text-white" />
               <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
             </div>
             <div>
               <h3 className="text-white font-bold text-sm tracking-wide">Mortanas Asistan</h3>
               <span className="text-primary-200 text-[10px] flex items-center gap-1.5 uppercase font-semibold tracking-wider">
                 <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Çevrimiçi
               </span>
             </div>
           </div>
           <button 
             onClick={() => setIsOpen(false)}
             className="text-primary-200 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg"
           >
             <X className="w-5 h-5" />
           </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent" ref={scrollRef}>
           {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg border border-white/5 ${msg.role === 'user' ? 'bg-slate-700' : 'bg-primary-600'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4 text-slate-300" /> : <Bot className="w-4 h-4 text-white" />}
                </div>
                <div className={`p-3.5 rounded-2xl max-w-[85%] text-sm leading-relaxed shadow-md ${
                  msg.role === 'user' 
                    ? 'bg-slate-800 text-white rounded-tr-none border border-slate-700' 
                    : 'bg-gradient-to-br from-primary-900/80 to-slate-800 text-slate-100 rounded-tl-none border border-primary-500/20'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-2.5">
                 <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center shrink-0 shadow-lg">
                   <Bot className="w-4 h-4 text-white" />
                 </div>
                 <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none flex items-center gap-2 border border-slate-700">
                   <Loader2 className="w-3 h-3 animate-spin text-primary-400" />
                   <span className="text-slate-400 text-xs">
                     {chatStep < 3 ? 'Kaydediyor...' : 'Yazıyor...'}
                   </span>
                 </div>
              </div>
            )}
        </div>

        {/* Input Area */}
        <div className="p-3 bg-slate-950 border-t border-slate-800">
           {/* Horizontal Scroll Suggestions - Only show in initial step or ready step */}
           {(chatStep === 0 || chatStep === 3) && (
             <div className="flex gap-2 overflow-x-auto pb-3 mb-1 scrollbar-hide mask-fade-right">
                {suggestedQuestions.map((q, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(q)}
                    disabled={isLoading}
                    className="whitespace-nowrap px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-primary-500/50 text-slate-300 text-xs rounded-full transition-all flex items-center gap-1 shrink-0"
                  >
                    <Sparkles className="w-3 h-3 text-primary-500" />
                    {q}
                  </button>
                ))}
             </div>
           )}
           
           <div className="relative">
             <input
               type={chatStep === 2 ? "email" : "text"}
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder={chatStep === 1 ? "Adınız..." : chatStep === 2 ? "E-posta adresiniz..." : "Sorunuzu yazın..."}
               className="w-full bg-slate-900 text-white border border-slate-700 rounded-xl py-3 pl-4 pr-10 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all text-sm placeholder:text-slate-600"
             />
             <button 
               onClick={() => handleSend()}
               disabled={isLoading || !input.trim()}
               className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg disabled:opacity-50 disabled:hover:bg-primary-600 transition-colors"
             >
               {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
             </button>
           </div>
           <div className="text-center mt-2">
             <p className="text-[10px] text-slate-600 flex items-center justify-center gap-1">
               <Bot className="w-3 h-3" /> Powered by Mortanas AI
             </p>
           </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed bottom-6 right-4 md:right-8 z-[60] w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group border-2 border-slate-800 ${
            isOpen ? 'bg-slate-700 rotate-90' : 'bg-gradient-to-br from-primary-600 to-primary-500 hover:shadow-primary-600/50'
        }`}
      >
        {isOpen ? (
            <Minimize2 className="w-6 h-6 md:w-7 md:h-7 text-white" />
        ) : (
            <>
                <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
                <span className="absolute top-0 right-0 flex h-4 w-4 -mt-1 -mr-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] text-white items-center justify-center font-bold border border-slate-900">1</span>
                </span>
            </>
        )}
        
        {/* Tooltip */}
        {!isOpen && isHovered && (
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-4 py-2 rounded-xl font-bold whitespace-nowrap shadow-xl animate-fade-in-right z-50">
                <span className="relative flex items-center gap-2">
                    <Bot className="w-4 h-4 text-primary-600" />
                    Sorularınızı Yanıtlayayım?
                    <span className="absolute top-1/2 -right-[22px] -translate-y-1/2 border-[8px] border-transparent border-l-white"></span>
                </span>
            </div>
        )}
      </button>
    </>
  );
};

export default DemoChat;
