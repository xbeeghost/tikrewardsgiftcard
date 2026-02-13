
import React from 'react';

interface HeroProps {
  onSelectReward: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSelectReward }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff0050]/20 blur-[120px] rounded-full -mr-48 -mt-24"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00f2ea]/10 blur-[120px] rounded-full -ml-48 -mb-24"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">
          <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          2,481 People Online Now
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6">
          Get Your Favorite <br />
          <span className="tiktok-text-gradient">Gift Card</span> in Minutes
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Simply install TikTok, scroll for 60 seconds, and claim your instant reward. 
          Choose from Amazon, Roblox, PlayStation, and more!
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onSelectReward}
            className="w-full sm:w-auto tiktok-gradient text-white px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,0,80,0.3)] hover:shadow-[0_0_30px_rgba(255,0,80,0.5)] transition-all transform hover:-translate-y-1"
          >
            GET STARTED NOW
          </button>
          <div className="flex items-center gap-3 bg-white/5 px-6 py-4 rounded-full border border-white/10">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i + 20}/32/32`} 
                  className="w-8 h-8 rounded-full border-2 border-[#010101]" 
                  alt="user"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-300">120k+ users joined</span>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex items-center justify-center p-4 border border-white/5 rounded-xl">Amazon</div>
          <div className="flex items-center justify-center p-4 border border-white/5 rounded-xl">Google Play</div>
          <div className="flex items-center justify-center p-4 border border-white/5 rounded-xl">PlayStation</div>
          <div className="flex items-center justify-center p-4 border border-white/5 rounded-xl">Roblox</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
