
import React from 'react';

interface Reward {
  id: string;
  name: string;
  brand: string;
  value: string;
  color: string;
  logo: string;
}

interface RewardsProps {
  selected: string | null;
  onSelect: (id: string) => void;
}

const rewards: Reward[] = [
  { id: '1', name: 'Amazon $50', brand: 'Amazon', value: '$50', color: 'bg-orange-500', logo: 'A' },
  { id: '2', name: 'Roblox 2000 R$', brand: 'Roblox', value: '2000 R$', color: 'bg-red-600', logo: 'R' },
  { id: '3', name: 'Google Play $25', brand: 'Play', value: '$25', color: 'bg-green-500', logo: 'G' },
  { id: '4', name: 'PlayStation $60', brand: 'PSN', value: '$60', color: 'bg-blue-600', logo: 'P' },
  { id: '5', name: 'Xbox $50', brand: 'Xbox', value: '$50', color: 'bg-green-700', logo: 'X' },
  { id: '6', name: 'Apple Card $30', brand: 'Apple', value: '$30', color: 'bg-gray-400', logo: '🍎' },
];

const Rewards: React.FC<RewardsProps> = ({ selected, onSelect }) => {
  
  // ==========================================
  // الرابط الخاص بك تم وضعه هنا بنجاح
  // ==========================================
  const MY_DOWNLOAD_LINK = "https://lockedapp.store/cl/i/d224j6"; 

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Reward</h2>
          <p className="text-gray-400">We have limited stock. Pick yours before it's gone!</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <div 
              key={reward.id}
              onClick={() => onSelect(reward.id)}
              className={`group relative p-6 rounded-[2rem] cursor-pointer transition-all duration-300 border-2 overflow-hidden
                ${selected === reward.id ? 'border-[#ff0050] bg-white/10 scale-[1.02]' : 'border-white/10 bg-white/5 hover:border-white/20'}
              `}
            >
              {/* Card Decoration */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${reward.color} opacity-20 blur-3xl -mr-16 -mt-16`}></div>

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`w-14 h-14 ${reward.color} rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-xl`}>
                  {reward.logo}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-400">{reward.brand}</h4>
                  <p className="text-2xl font-black">{reward.value}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-8 relative z-10">
                <div className="text-sm font-medium text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  In Stock
                </div>
                <button 
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all
                    ${selected === reward.id ? 'tiktok-gradient text-white' : 'bg-white/10 text-white group-hover:bg-white/20'}
                  `}
                >
                  {selected === reward.id ? 'SELECTED' : 'SELECT'}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {selected && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => window.open(MY_DOWNLOAD_LINK, '_blank')}
              className="tiktok-gradient px-12 py-5 rounded-full font-black text-xl shadow-[0_0_30px_rgba(255,0,80,0.4)] hover:scale-105 transition-all flex items-center gap-3 mx-auto animate-pulse"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              DOWNLOAD & CLAIM NOW
            </button>
            <p className="mt-4 text-sm text-gray-500 flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Waiting for installation to finish...
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Rewards;
