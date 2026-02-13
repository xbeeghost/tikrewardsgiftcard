
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-[#010101] border-t border-white/5">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-6 h-6 tiktok-gradient rounded flex items-center justify-center font-black text-black text-sm">T</div>
          <span className="font-bold text-lg tracking-tight text-white">TokRewards</span>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-500 mb-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookies</a>
          <a href="#" className="hover:text-white">Contact Us</a>
        </div>

        <p className="text-xs text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Disclaimer: TokRewards is an independent reward portal and is not affiliated with, authorized, or endorsed by TikTok Inc., ByteDance Ltd., Amazon.com Inc., Roblox Corporation, or any other trademarked companies listed on this page. All trademarks are the property of their respective owners.
        </p>
        
        <p className="mt-8 text-xs text-gray-700">
          &copy; 2024 TokRewards. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
