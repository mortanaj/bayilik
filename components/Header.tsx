
import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, Lock, Users, ArrowRight } from 'lucide-react';
import { getNavLinks } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Get nav links
  const navLinks = getNavLinks(t);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openStrategyModal = () => {
    window.dispatchEvent(new CustomEvent('open-strategy-modal'));
    setIsOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent, link: any) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (link.isPage) {
      const pageName = link.href.replace('#page-', '');
      window.dispatchEvent(new CustomEvent('navigate-page', { detail: pageName }));
    } else {
      window.dispatchEvent(new CustomEvent('navigate-page', { detail: 'home' }));
      setTimeout(() => {
        const element = document.querySelector(link.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const goHome = () => {
    window.dispatchEvent(new CustomEvent('navigate-page', { detail: 'home' }));
    window.scrollTo(0, 0);
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-slate-950/90 backdrop-blur-md shadow-xl border-slate-800 py-3' 
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={goHome}>
          <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 group-hover:border-primary-600 transition-colors">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Mortanas<span className="text-primary-500">.ai</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              className={`text-sm font-medium transition-colors hover:text-white ${
                link.isPage ? 'text-slate-300' : 'text-slate-400'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          
          {/* Community Link */}
          <a 
            href="#" 
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium group"
          >
            <Users className="w-4 h-4 group-hover:text-primary-400 transition-colors" />
            <span>Topluluk</span>
          </a>

          {/* Partner Login */}
          <a 
            href="#" 
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-medium bg-slate-900/50 hover:bg-slate-800 px-4 py-2 rounded-lg border border-slate-800"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Partner Girişi</span>
          </a>

          {/* CTA Button */}
          <button 
            onClick={openStrategyModal}
            className="bg-white text-slate-950 hover:bg-slate-200 px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg shadow-white/5 flex items-center gap-2"
          >
            {t.nav.strategy} <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="xl:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-slate-800 shadow-2xl flex flex-col h-[calc(100vh-80px)] overflow-y-auto">
          <div className="p-4 space-y-1">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`block px-4 py-3 rounded-lg hover:bg-slate-900 font-medium ${
                  link.isPage ? 'text-white' : 'text-slate-400'
                }`}
                onClick={(e) => handleNavClick(e, link)}
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="mt-auto p-6 border-t border-slate-900 space-y-4 bg-slate-900/50">
             <a href="#" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-800 text-slate-300 font-medium">
                <Lock className="w-4 h-4" /> Partner Girişi
             </a>
             <button 
              onClick={openStrategyModal}
              className="block w-full bg-primary-600 text-white px-5 py-4 rounded-xl font-bold shadow-lg text-center"
            >
              {t.nav.strategy}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
