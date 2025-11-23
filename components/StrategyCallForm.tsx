
import React, { useState } from 'react';
import { X, Send, CheckCircle, Loader2, User, Mail, Phone, Building } from 'lucide-react';

interface StrategyCallFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const StrategyCallForm: React.FC<StrategyCallFormProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    agencyName: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call and save to localStorage for the Admin Panel
    setTimeout(() => {
      const newLead = {
        ...formData,
        id: Date.now(),
        date: new Date().toLocaleString('tr-TR'),
        status: 'Yeni'
      };

      const existingLeads = JSON.parse(localStorage.getItem('mortanas_leads') || '[]');
      localStorage.setItem('mortanas_leads', JSON.stringify([newLead, ...existingLeads]));

      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form after 2 seconds and close
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', phone: '', agencyName: '', message: '' });
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-slate-900 w-full max-w-lg rounded-2xl border border-slate-700 shadow-2xl overflow-hidden animate-fade-in-up">
        
        {/* Header */}
        <div className="bg-slate-800/50 p-4 border-b border-slate-700 flex items-center justify-between">
          <h3 className="text-white font-bold text-lg">Strateji Görüşmesi Planla</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success State */}
        {isSuccess ? (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h4 className="text-2xl font-bold text-white mb-2">Başvurunuz Alındı!</h4>
            <p className="text-slate-400">Uzmanlarımız en kısa sürede sizinle iletişime geçecektir.</p>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-sm text-slate-400 mb-4">
              Ajansınızı büyütmek için size özel bir yol haritası çıkaralım. Lütfen bilgilerinizi eksiksiz doldurun.
            </p>

            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  required
                  placeholder="Adınız Soyadınız"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:border-primary-500 focus:outline-none transition-colors text-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="email" 
                  required
                  placeholder="E-posta Adresiniz"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:border-primary-500 focus:outline-none transition-colors text-sm"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="tel" 
                    required
                    placeholder="Telefon No"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:border-primary-500 focus:outline-none transition-colors text-sm"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Ajans / Şirket Adı"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:border-primary-500 focus:outline-none transition-colors text-sm"
                    value={formData.agencyName}
                    onChange={(e) => setFormData({...formData, agencyName: e.target.value})}
                  />
                </div>
              </div>

              <textarea 
                rows={3}
                placeholder="Bize sormak istediğiniz özel bir konu var mı?"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:border-primary-500 focus:outline-none transition-colors text-sm resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Gönderiliyor...
                </>
              ) : (
                <>
                  Görüşme Talep Et <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default StrategyCallForm;
