import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Star, Camera, Coffee, Gift, Map, Laugh, Award, Heart } from 'lucide-react';
import { TIMELINE_CONFIG } from '../config';

interface TimelineProps {
  isDarkMode: boolean;
}

const getIconElement = (name: string) => {
  switch (name) {
    case 'Star': return <Star className="w-5 h-5" />;
    case 'Camera': return <Camera className="w-5 h-5" />;
    case 'Coffee': return <Coffee className="w-5 h-5" />;
    case 'Gift': return <Gift className="w-5 h-5" />;
    case 'Map': return <Map className="w-5 h-5" />;
    case 'Laugh': return <Laugh className="w-5 h-5" />;
    case 'Award': return <Award className="w-5 h-5" />;
    case 'Heart':
    default: return <Heart className="w-5 h-5" />;
  }
};

export default function Timeline({ isDarkMode }: TimelineProps) {
  return (
    <section id="timeline" className="py-24 relative max-w-7xl mx-auto px-6 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[25%] left-[-5%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[300px] h-[300px] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Heading */}
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="text-center mb-20">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Our Journey{' '}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
          <p className={`max-w-md mx-auto text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Tracing our beautiful milestones, laughing over silly memories, and honoring every single step of this year.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>
      </ScrollReveal>

      {/* Timeline core */}
      <div className="relative">
        {/* Center line (Desktop) / Left Line (Mobile) */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 via-purple-500 to-sky-500 rounded-full transform -translate-x-1/2" />

        <div className="space-y-12">
          {TIMELINE_CONFIG.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={event.id}
                className={`relative flex flex-col md:flex-row items-stretch ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Node Dot / Bubble */}
                <div className="absolute left-4 md:left-1/2 top-6 w-10 h-10 rounded-full border-4 border-[#0d0714] bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white transform -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(236,72,153,0.4)] hover:scale-115 transition-transform duration-300">
                  <Heart className="w-4 h-4 fill-current" />
                </div>

                {/* Left/Right spacer for layout alignment */}
                <div className="hidden md:block w-1/2" />

                {/* Content Panel */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <ScrollReveal
                    animation={isEven ? 'fade-left' : 'fade-right'}
                    delay={100}
                  >
                    <div
                      className={`relative p-6 sm:p-8 rounded-2xl transition-all duration-300 group ${
                        isDarkMode
                          ? 'glass-card border-white/5 text-gray-200'
                          : 'glass-card-light border-pink-100 text-gray-800'
                      }`}
                    >
                      {/* Event Icon Tag / Badge */}
                      <div className={`inline-flex p-3 rounded-xl text-white bg-gradient-to-r ${event.color} mb-4 shadow-md`}>
                        {getIconElement(event.iconName)}
                      </div>

                      <span className={`block font-mono text-xs font-semibold uppercase tracking-wider mb-1 ${
                        isDarkMode ? 'text-pink-400' : 'text-purple-600'
                      }`}>
                        {event.date}
                      </span>

                      <h3 className="font-outfit text-xl sm:text-2xl font-bold mb-3 tracking-wide">
                        {event.title}
                      </h3>

                      <p className={`text-sm sm:text-base leading-relaxed ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {event.description}
                      </p>

                      {/* Small arrow pointers on desktop */}
                      <div
                        className={`hidden md:block absolute top-8 w-4 h-4 transform rotate-45 border-t border-l ${
                          isDarkMode
                            ? 'bg-[#1a1129]/80 border-white/5'
                            : 'bg-white border-pink-100'
                        } ${
                          isEven
                            ? 'left-[-9px] border-r-0 border-b-0'
                            : 'right-[-9px] border-l-0 border-t-0 border-r border-b'
                        }`}
                        style={{
                          background: isDarkMode ? 'rgba(25, 18, 40, 0.9)' : '#ffffff'
                        }}
                      />
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
