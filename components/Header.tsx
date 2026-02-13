
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 tiktok-gradient rounded-md flex items-center justify-center font-black text-black text-xl">T</div>
          <span className="font-bold text-xl tracking-tight">Tok<span className="text-[#00f2ea]">Rewards</span></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <a href="#steps" className="hover:text-[#ff0050] transition-colors">How it Works</a>
          <a href="#rewards" className="hover:text-[#00f2ea] transition-colors">Rewards</a>
          <a href="#reviews" className="hover:text-[#ff0050] transition-colors">Reviews</a>
        </nav>

        <button className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full text-sm font-bold transition-all border border-white/20">
          Support
        </button>
      </div>
    </header>
  );
};

export default Header;
