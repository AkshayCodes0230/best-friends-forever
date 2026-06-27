import React, { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface FriendshipQuote {
  id: number;
  text: string;
  author: string;
}

const QUOTES_LIST: FriendshipQuote[] = [
  {
    id: 1,
    text: "Good friends make the good times better and the hard times easier.",
    author: "Anchal & Krish",
  },
  {
    id: 2,
    text: "One year, 365 days, and countless unforgettable memories stored in our hearts.",
    author: "Friendship Chapter 1",
  },
  {
    id: 3,
    text: "Friendship is the sunshine of life, warming our souls and lighting up our days.",
    author: "Beautiful Bond",
  },
  {
    id: 4,
    text: "Some people become family without sharing blood. Thank you for being my family.",
    author: "Soul Connection",
  },
  {
    id: 5,
    text: "A single loyal friend is worth a thousand fake relations. Cheers to our 1-year mark!",
    author: "Milestone Celebration",
  },
];

interface QuotesProps {
  isDarkMode: boolean;
}

export default function Quotes({ isDarkMode }: QuotesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  // Auto-play the slider
  useEffect(() => {
    const timer = setInterval(() => {
      triggerNextQuote();
    }, 5000);

    return () => clearInterval(timer);
  }, [activeIndex]);

  const triggerNextQuote = () => {
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % QUOTES_LIST.length);
      setIsFading(false);
    }, 400); // sync with animation timing
  };

  const triggerPrevQuote = () => {
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + QUOTES_LIST.length) % QUOTES_LIST.length);
      setIsFading(false);
    }, 400);
  };

  return (
    <section id="quotes" className="py-20 relative max-w-5xl mx-auto px-6 overflow-hidden">
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="text-center mb-12">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight">
            Friendship{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Quotes
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>
      </ScrollReveal>

      <ScrollReveal animation="zoom-in" delay={150}>
        <div
          className={`relative p-8 sm:p-16 rounded-3xl text-center overflow-hidden transition-all duration-300 ${
            isDarkMode
              ? 'glass-panel border-white/5 shadow-2xl bg-gradient-to-br from-pink-500/5 via-purple-500/5 to-transparent'
              : 'glass-panel-light border-pink-100 shadow-xl bg-gradient-to-br from-pink-50/50 via-purple-50/50 to-transparent'
          }`}
        >
          {/* Quote Mark background decorator */}
          <div className="absolute top-8 left-8 text-pink-500/10 pointer-events-none select-none">
            <Quote className="w-20 h-20 transform rotate-180" />
          </div>

          {/* Quotation text box with fade transition */}
          <div
            className={`transition-all duration-500 transform ${
              isFading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}
          >
            <p className={`font-serif text-2xl sm:text-3xl lg:text-4xl italic leading-relaxed mb-8 max-w-3xl mx-auto ${
              isDarkMode ? 'text-pink-100 text-glow-pink' : 'text-purple-950 font-medium'
            }`}>
              &ldquo;{QUOTES_LIST[activeIndex].text}&rdquo;
            </p>

            <span className={`block font-outfit text-sm font-bold tracking-widest uppercase ${
              isDarkMode ? 'text-pink-400' : 'text-purple-600'
            }`}>
              — {QUOTES_LIST[activeIndex].author}
            </span>
          </div>

          {/* Interactive Navigation Chevrons */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={triggerPrevQuote}
              className={`p-3 rounded-full transition-all duration-300 focus:outline-none ${
                isDarkMode
                  ? 'bg-white/5 border border-white/10 text-white hover:bg-white/15'
                  : 'bg-gray-100 border border-gray-200 text-purple-600 hover:bg-gray-200'
              }`}
              aria-label="Previous Quote"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider Dots */}
            <div className="flex items-center gap-2">
              {QUOTES_LIST.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsFading(true);
                    setTimeout(() => {
                      setActiveIndex(index);
                      setIsFading(false);
                    }, 400);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                    activeIndex === index
                      ? 'w-8 bg-gradient-to-r from-pink-500 to-purple-600'
                      : isDarkMode
                      ? 'w-2.5 bg-white/20 hover:bg-white/40'
                      : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={triggerNextQuote}
              className={`p-3 rounded-full transition-all duration-300 focus:outline-none ${
                isDarkMode
                  ? 'bg-white/5 border border-white/10 text-white hover:bg-white/15'
                  : 'bg-gray-100 border border-gray-200 text-purple-600 hover:bg-gray-200'
              }`}
              aria-label="Next Quote"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
