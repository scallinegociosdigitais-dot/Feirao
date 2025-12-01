import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroVideo } from './components/HeroVideo';
import { PartnerGrid } from './components/PartnerGrid';
import { BenefitsSection } from './components/BenefitsSection';
import { AboutEventSection } from './components/AboutEventSection';
import { Footer } from './components/Footer';
import { ContentProvider } from './context/ContentContext';
import { AdminPanel } from './components/AdminPanel';
import { TickerBanner } from './components/TickerBanner';
import { ScriptManager } from './components/ScriptManager';

const App: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <ContentProvider>
      <ScriptManager />
      <div className="min-h-screen flex flex-col font-sans relative">
        <Header />
        <main className="flex-grow">
          <HeroVideo />
          <TickerBanner />
          <PartnerGrid />
          <AboutEventSection />
          <BenefitsSection />
        </main>
        <Footer onOpenAdmin={() => setIsLoginModalOpen(true)} />
        <AdminPanel 
          loginModalOpen={isLoginModalOpen} 
          onCloseLogin={() => setIsLoginModalOpen(false)} 
        />
      </div>
    </ContentProvider>
  );
};

export default App;