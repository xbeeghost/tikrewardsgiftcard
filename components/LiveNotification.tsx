
import React, { useState, useEffect } from 'react';

const names = ["James", "Emma", "Liam", "Sophia", "Noah", "Isabella", "William", "Mia"];
const actions = ["claimed a $50 Amazon card", "received 2000 Robux", "got a $25 Play Store card", "unlocked a $60 PSN card"];

const LiveNotification: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ name: "", action: "" });

  useEffect(() => {
    const showNotification = () => {
      setData({
        name: names[Math.floor(Math.random() * names.length)],
        action: actions[Math.floor(Math.random() * actions.length)]
      });
      setVisible(true);
      
      setTimeout(() => setVisible(false), 5000);
    };

    const interval = setInterval(() => {
      showNotification();
    }, 15000 + Math.random() * 10000);

    // Initial show
    setTimeout(showNotification, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className={`fixed bottom-24 md:bottom-8 left-4 z-50 transition-all duration-500 transform 
        ${visible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}
      `}
    >
      <div className="glass px-5 py-3 rounded-2xl flex items-center gap-3 border border-white/10 shadow-2xl max-w-[280px]">
        <div className="relative">
          <img src={`https://picsum.photos/seed/${data.name}/40/40`} className="w-10 h-10 rounded-full" alt="user" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-[#010101] rounded-full"></div>
        </div>
        <div>
          <p className="text-xs font-bold"><span className="tiktok-text-gradient">{data.name}</span> just</p>
          <p className="text-[10px] text-gray-400 font-medium">{data.action}</p>
        </div>
      </div>
    </div>
  );
};

export default LiveNotification;
