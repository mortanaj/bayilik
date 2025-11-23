
import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Integrations from './components/Integrations';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Modules from './components/Modules';
import Pricing from './components/Pricing';
import DemoChat from './components/DemoChat';
import FAQ from './components/FAQ';
import FomoCta from './components/FomoCta';
import Footer from './components/Footer';
import UrgencyBanner from './components/UrgencyBanner';
import SocialProof from './components/SocialProof';
import RevenueModels from './components/RevenueModels';
import CaseStudies from './components/CaseStudies';
import Comparison from './components/Comparison';
import References from './components/References';
import MarketPotential from './components/MarketPotential';
import VideoAcademy from './components/VideoAcademy';
import GovernmentReferences from './components/GovernmentReferences';
import StrategyCallForm from './components/StrategyCallForm';
import AdminDashboard from './components/AdminDashboard';
import SystemWorkflow from './components/SystemWorkflow';
import LiveDemoSection from './components/LiveDemoSection';
import TextChatbotPage from './components/TextChatbotPage';
import VoiceChatbotPage from './components/VoiceChatbotPage';
import ChatVoiceSection from './components/ChatVoiceSection';
import AiAgencyPage from './components/AiAgencyPage';
import FullPricingPage from './components/FullPricingPage';
import AiShiftSection from './components/AiShiftSection';
import AgencyBenefits from './components/AgencyBenefits';
import EntrepreneurSupport from './components/EntrepreneurSupport';

const AppContent: React.FC = () => {
  const [isStrategyModalOpen, setIsStrategyModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'admin' | 'text-chatbot' | 'voice-chatbot' | 'ai-agency' | 'pricing-full'>('home');

  useEffect(() => {
    // Event Listener for opening modal from any component
    const handleOpenModal = () => setIsStrategyModalOpen(true);
    window.addEventListener('open-strategy-modal', handleOpenModal);

    // Event Listener for navigating to admin
    const handleNavigateAdmin = () => {
      setCurrentPage('admin');
      window.scrollTo(0, 0);
    };
    window.addEventListener('navigate-admin', handleNavigateAdmin);

    // Event Listener for navigating pages
    const handleNavigatePage = (e: any) => {
      setCurrentPage(e.detail);
      window.scrollTo(0, 0);
    };
    window.addEventListener('navigate-page', handleNavigatePage);

    return () => {
      window.removeEventListener('open-strategy-modal', handleOpenModal);
      window.removeEventListener('navigate-admin', handleNavigateAdmin);
      window.removeEventListener('navigate-page', handleNavigatePage);
    };
  }, []);

  if (currentPage === 'admin') {
    return <AdminDashboard onLogout={() => setCurrentPage('home')} />;
  }

  return (
    <div className="font-sans text-slate-200 antialiased bg-slate-900 min-h-screen relative selection:bg-primary-500 selection:text-white">
       {/* Global Background Effects - Hero Style Applied Everywhere */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-slate-900">
            <div className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] bg-primary-900/10 rounded-full blur-3xl"></div>
            <div className="absolute top-[40%] -left-[10%] w-[50vw] h-[50vw] bg-purple-900/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[10%] right-[20%] w-[40vw] h-[40vw] bg-blue-900/10 rounded-full blur-3xl"></div>
         </div>
      </div>

      <div className="relative z-10">
        <Header />
        
        {/* Routing Logic */}
        {currentPage === 'home' && (
          <main>
            <Hero />
            <AgencyBenefits />
            <AiShiftSection />
            <ChatVoiceSection />
            <RevenueModels />
            <LiveDemoSection />
            <EntrepreneurSupport />
            <MarketPotential />
            <Comparison />
            <Integrations />
            <Modules />
            <SystemWorkflow />
            <HowItWorks />
            <VideoAcademy />
            <Features />
            <FAQ />
            <Pricing />
            <References />
            <FomoCta />
            <UrgencyBanner />
            <GovernmentReferences />
          </main>
        )}

        {currentPage === 'text-chatbot' && (
          <main>
            <TextChatbotPage />
            <Pricing />
            <FomoCta />
          </main>
        )}

        {currentPage === 'voice-chatbot' && (
          <main>
            <VoiceChatbotPage />
            <Pricing />
            <FomoCta />
          </main>
        )}

        {currentPage === 'ai-agency' && (
          <main>
            <AiAgencyPage />
          </main>
        )}

        {currentPage === 'pricing-full' && (
          <main>
            <FullPricingPage />
          </main>
        )}

        <Footer />
        
        {/* Floating Components */}
        <SocialProof />
        <DemoChat />
        <StrategyCallForm isOpen={isStrategyModalOpen} onClose={() => setIsStrategyModalOpen(false)} />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
