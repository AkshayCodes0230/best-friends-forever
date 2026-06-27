import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Sparkles, Star } from 'lucide-react';
import { STORY_CONFIG } from '../config';

interface StoryProps {
  isDarkMode: boolean;
}

export default function Story({ isDarkMode }: StoryProps) {
  return (
    <section id="story" className="py-24 relative max-w-7xl mx-auto px-6">
      {/* Background decorations specific to story */}
      <div className="absolute top-[10%] right-[10%] text-pink-500/10 pointer-events-none select-none">
        <Sparkles className="w-24 h-24" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Visual accent / short summary quote */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <ScrollReveal animation="fade-right" delay={150}>
            <div className="relative p-8 rounded-3xl overflow-hidden glass-card border-white/5 shadow-2xl bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-transparent">
              <div className="absolute top-4 left-4 text-purple-400">
                <Star className="w-6 h-6 fill-purple-400/20" />
              </div>
              
              <p className={`font-serif text-2xl md:text-3xl italic leading-relaxed text-center py-6 ${
                isDarkMode ? 'text-pink-100' : 'text-purple-950 font-semibold'
              }`}>
                {STORY_CONFIG.quote}
              </p>

              <div className="flex justify-center gap-1.5 text-pink-500 mt-4">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Heartfelt Story glass panel */}
        <div className="lg:col-span-7">
          <ScrollReveal animation="fade-left" delay={200}>
            <div className={`p-8 sm:p-12 rounded-3xl transition-all duration-300 relative ${
              isDarkMode
                ? 'glass-panel border-white/5 text-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
                : 'glass-panel-light border-pink-100 text-gray-800 shadow-[0_8px_32px_rgba(236,72,153,0.05)]'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />

              <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight mb-6">
                Our{' '}
                <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
                  Story
                </span>
              </h2>

              <div className="space-y-6 text-base sm:text-lg leading-relaxed font-sans font-light">
                <p>
                  It has been exactly one year since our paths crossed, and what an extraordinary journey it has been. 
                  What started as a simple, casual conversation has blossomed into one of the most beautiful and precious friendships of our lives. 
                  In these 365 days, we have shared countless laughs, supported each other through ups and downs, and created a bond that feels older than time itself.
                </p>

                <p>
                  Whether it was sitting together for hours talking about everything and nothing, sending silly late-night memes, or sharing our deepest dreams and fears, 
                  every moment spent with you has added a spark of joy and warmth to my life. You have been my confidant, my partner-in-crime, and my absolute safe space.
                </p>

                <p>
                  {STORY_CONFIG.paragraph1}
                </p>

                <p>
                  {STORY_CONFIG.paragraph2}
                </p>

                <p className="font-medium text-pink-500 pt-2">
                  {STORY_CONFIG.finalWish}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
