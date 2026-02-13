
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Steps from './components/Steps';
import Rewards from './components/Rewards';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import Footer from './components/Footer';
import LiveNotification from './components/LiveNotification';

const App: React.FC = () => {
  const [selectedReward, setSelectedReward] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <Hero onSelectReward={() => {
          const rewardsEl = document.getElementById('rewards');
          rewardsEl?.scrollIntoView({ behavior: 'smooth' });
        }} />
        
        <Steps />
        
        <div id="rewards">
          <Rewards 
            selected={selectedReward} 
            onSelect={setSelectedReward} 
          />
        </div>
        
        <Reviews />
        
        <Faq />
      </main>
      
      <Footer />
      
      {/* Real-time "social proof" popup */}
      <LiveNotification />
      
      {/* Sticky CTA for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 glass z-40">
        <button 
          onClick={() => {
            const rewardsEl = document.getElementById('rewards');
            rewardsEl?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full tiktok-gradient text-white font-bold py-3 rounded-full shadow-lg transform active:scale-95 transition-all"
        >
          CLAIM YOUR CARD NOW
        </button>
      </div>
    </div>
  );
};

export default App;
