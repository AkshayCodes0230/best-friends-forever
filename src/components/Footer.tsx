import React from 'react';
import { Heart } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  return (
    <footer id="contact" className="relative pt-24 pb-12 mt-12 max-w-7xl mx-auto px-6 overflow-hidden">
      {/* Visual glowing backgrounds */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[300px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none select-none" />

      {/* Footer Branding line */}
      <div className="border-t border-pink-500/10 pt-12 flex flex-col items-center text-center gap-6 relative z-20">
        {/* Core Heart Icon decoration */}
        <div className="flex items-center gap-2 group cursor-pointer select-none">
          <span className="font-outfit font-black tracking-widest text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
            ❤️ ANCHAL
          </span>
          <Heart className="w-5 h-5 text-pink-500 fill-pink-500 animate-pulse" />
          <span className="font-outfit font-black tracking-widest text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
            KRISH ❤️
          </span>
        </div>

        {/* Text and quote */}
        <div className="max-w-md">
          <p className={`text-sm font-light mb-2 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Made with ❤️ for celebrating one unforgettable year of beautiful friendship, laughters, and trust.
          </p>
          <span className={`text-xs font-mono tracking-widest uppercase ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            365 Days • Countless Memories
          </span>
        </div>

        {/* Copyright current year */}
        <div className={`text-[10px] font-mono uppercase tracking-widest ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>
          &copy; {new Date().getFullYear()} Anchal & Krish. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
