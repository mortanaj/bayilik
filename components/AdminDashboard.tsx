
import React, { useState, useEffect } from 'react';
import { Lock, LogOut, Trash2, Search, Download } from 'lucide-react';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  agencyName: string;
  message: string;
  date: string;
  status: string;
}

const AdminDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedLeads = localStorage.getItem('mortanas_leads');
    if (storedLeads) {
      setLeads(JSON.parse(storedLeads));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded password for demo purposes
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Hatalı şifre!');
    }
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
      const updatedLeads = leads.filter(l => l.id !== id);
      setLeads(updatedLeads);
      localStorage.setItem('mortanas_leads', JSON.stringify(updatedLeads));
    }
  };

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.agencyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
              <Lock className="w-8 h-8 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-white">Yönetici Girişi</h2>
            <p className="text-slate-400 text-sm mt-2">Lütfen panele erişmek için şifrenizi girin.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifre"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:outline-none"
            />
            <button 
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 rounded-xl transition-colors"
            >
              Giriş Yap
            </button>
            <button 
              type="button"
              onClick={onLogout}
              className="w-full text-slate-500 hover:text-white text-sm mt-4"
            >
              ← Ana Sayfaya Dön
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Başvuru Yönetimi</h1>
            <p className="text-slate-400">Web sitesinden gelen strateji görüşmesi talepleri.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg border border-slate-700 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Çıkış
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 mb-6 flex flex-col md:flex-row gap-4 justify-between">
           <div className="relative w-full md:w-96">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
             <input 
                type="text" 
                placeholder="İsim, E-posta veya Ajans ara..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary-500"
             />
           </div>
           <div className="flex gap-2">
             <div className="px-4 py-2 bg-primary-900/30 border border-primary-500/30 rounded-lg text-primary-400 text-sm font-bold">
               Toplam: {leads.length}
             </div>
           </div>
        </div>

        {/* Table */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-4 font-semibold">Tarih</th>
                  <th className="p-4 font-semibold">Ad Soyad</th>
                  <th className="p-4 font-semibold">Ajans</th>
                  <th className="p-4 font-semibold">İletişim</th>
                  <th className="p-4 font-semibold">Mesaj</th>
                  <th className="p-4 font-semibold text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 text-slate-400 whitespace-nowrap">{lead.date}</td>
                      <td className="p-4 font-medium text-white">{lead.name}</td>
                      <td className="p-4 text-slate-300">{lead.agencyName || '-'}</td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-white">{lead.phone}</span>
                          <span className="text-slate-500 text-xs">{lead.email}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-400 max-w-xs truncate" title={lead.message}>
                        {lead.message || '-'}
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => handleDelete(lead.id)}
                          className="p-2 hover:bg-red-900/30 text-slate-500 hover:text-red-400 rounded-lg transition-colors"
                          title="Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">
                      Kayıt bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
