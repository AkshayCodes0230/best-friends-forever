import React, { useState, useEffect } from 'react';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { HERO_CONFIG } from '../config';

interface HeroProps {
  isDarkMode: boolean;
}

const TYPING_PHRASES = [
  '365 Days Together',
  'Countless Memories',
  'Endless Laughter',
  'Best Friends Forever',
  'One Amazing Journey',
];

export default function Hero({ isDarkMode }: HeroProps) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      const fullPhrase = TYPING_PHRASES[currentPhraseIndex];

      if (!isDeleting) {
        // Typing
        setDisplayedText(fullPhrase.substring(0, displayedText.length + 1));
        setTypingSpeed(100);

        if (displayedText === fullPhrase) {
          // Pause at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setDisplayedText(fullPhrase.substring(0, displayedText.length - 1));
        setTypingSpeed(50);

        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
          return;
        }
      }

      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentPhraseIndex, typingSpeed]);

  const handleExploreClick = () => {
    const el = document.getElementById('story');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-16"
    >
      {/* Decorative Glowing Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] border border-pink-500/10 rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute w-[60vw] h-[60vw] max-w-[450px] max-h-[450px] border border-purple-500/5 rounded-full animate-pulse-slow pointer-events-none" style={{ animationDelay: '-3s' }} />
      </div>

      {/* Floating Sparkles */}
      <div className="absolute top-[20%] left-[10%] animate-float pointer-events-none">
        <Sparkles className="w-8 h-8 text-pink-500/40" />
      </div>
      <div className="absolute bottom-[30%] right-[12%] animate-float pointer-events-none" style={{ animationDelay: '-3s' }}>
        <Sparkles className="w-6 h-6 text-purple-500/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Animated Icon badge */}
        <div className={`mb-6 flex items-center justify-center p-4 rounded-full border animate-bounce-slow ${
          isDarkMode ? 'bg-white/5 border-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.15)]' : 'bg-pink-50 border-pink-100 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
        }`}>
          <Heart className="w-8 h-8 text-pink-500 fill-pink-500 animate-pulse" />
        </div>

        {/* Website Title */}
        <h1 className="font-outfit text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-2 select-none">
          <span className="block mb-2 text-glow-pink">{HERO_CONFIG.titleLine1}</span>
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
            {HERO_CONFIG.titleHighlight}
          </span>
        </h1>

        {/* Anchal & Krish heading */}
        <h2 className={`font-outfit text-2xl sm:text-4xl font-bold tracking-wider mb-8 ${
          isDarkMode ? 'text-gray-200' : 'text-gray-800'
        }`}>
          {HERO_CONFIG.subtitle}
        </h2>

        {/* Rotating Typing Effect */}
        <div className="h-16 flex items-center justify-center mb-12">
          <span className={`font-mono text-xl sm:text-3xl font-medium tracking-wide border-r-4 pr-2 select-none ${
            isDarkMode 
              ? 'text-pink-400 border-pink-500' 
              : 'text-purple-600 border-purple-500'
          }`} style={{ animation: 'blink 0.75s step-end infinite' }}>
            {displayedText}
          </span>
        </div>

        {/* Subtitle */}
        <p className={`max-w-xl text-base sm:text-lg mb-12 select-none italic font-serif leading-relaxed ${
          isDarkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          &ldquo;{HERO_CONFIG.quote.replace(/"/g, '')}&rdquo;
        </p>

        {/* Glowing Button */}
        <button
          onClick={handleExploreClick}
          className={`group flex items-center gap-3 px-8 py-4 rounded-full font-outfit font-semibold text-lg tracking-wide transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:translate-y-0 focus:outline-none ${
            isDarkMode
              ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 text-white shadow-[0_0_30px_rgba(236,72,153,0.4)] hover:shadow-[0_0_40px_rgba(236,72,153,0.6)]'
              : 'bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 text-white shadow-[0_4px_20px_rgba(236,72,153,0.3)] hover:shadow-[0_4px_30px_rgba(236,72,153,0.45)]'
          }`}
        >
          <span>{HERO_CONFIG.exploreButtonText}</span>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
        </button>
      </div>

      {/* Floating Animated Scroll Down Arrow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none">
        <span className={`text-xs font-mono tracking-widest uppercase ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Scroll Down</span>
        <div className="p-2 rounded-full border border-pink-500/10 animate-bounce">
          <ChevronDown className="w-5 h-5 text-pink-500" />
        </div>
      </div>
    </section>
  );
}
