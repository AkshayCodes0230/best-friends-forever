import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Calendar, Heart } from 'lucide-react';
import { MEMORY_ITEMS_CONFIG } from '../config';

interface MemoriesProps {
  isDarkMode: boolean;
}

export default function Memories({ isDarkMode }: MemoriesProps) {
  return (
    <section id="memories" className="py-24 relative max-w-7xl mx-auto px-6 overflow-hidden">
      {/* Decorative vector background */}
      <div className="absolute top-[20%] left-[10%] text-pink-500/5 select-none pointer-events-none">
        <Heart className="w-48 h-48 fill-current" />
      </div>

      {/* Heading */}
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Memory{' '}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
              Cards
            </span>
          </h2>
          <p className={`max-w-md mx-auto text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Sweet snapshots and small stories of our favorite hangouts. Edit these stories directly in the code.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>
      </ScrollReveal>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MEMORY_ITEMS_CONFIG.map((item, index) => (
          <ScrollReveal
            key={item.id}
            animation="fade-up"
            delay={index * 100}
          >
            {/* 
              KRISH: YOU CAN EDIT THE MEMORIES CARDS IN THE config.ts FILE!
              Each card has title, date, description, and image URL.
            */}
            <div
              className={`group flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300 relative ${
                isDarkMode
                  ? 'glass-card border-white/5 hover:border-pink-500/30'
                  : 'glass-card-light border-pink-100 hover:border-pink-300'
              }`}
            >
              {/* Card Image Area */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Float Emoji Bubble */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-lg shadow-lg select-none">
                  {item.emoji}
                </div>
              </div>

              {/* Card Info Area */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-pink-500" />
                  <span className={`font-mono text-xs font-semibold ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {item.date}
                  </span>
                </div>

                <h3 className="font-outfit font-bold text-xl mb-3 tracking-wide group-hover:text-pink-500 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className={`text-sm leading-relaxed flex-1 font-light ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {item.description}
                </p>

                {/* Micro-interaction element at bottom */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className={`text-xs font-mono tracking-widest uppercase ${
                    isDarkMode ? 'text-gray-500 group-hover:text-pink-400' : 'text-gray-400 group-hover:text-purple-600'
                  } transition-colors duration-300`}>
                    Cherished Moment
                  </span>
                  <Heart className="w-4 h-4 text-pink-500 fill-transparent group-hover:fill-pink-500 transform group-hover:scale-120 transition-all duration-300" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
