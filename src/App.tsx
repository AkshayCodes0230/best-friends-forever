import React, { useState, useEffect } from 'react';

// Styles
import './styles/App.css';

// Core Components
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Counter from './components/Counter';
import Story from './components/Story';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Memories from './components/Memories';
import Quotes from './components/Quotes';
import Celebration from './components/Celebration';
import Message from './components/Message';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';

// Icons for App.tsx utilities
import { ArrowUp, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const isDarkMode = false;
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Loading Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Back to Top and Device Type checking
  useEffect(() => {
    const checkScrollAndDevice = () => {
      // Show back to top button
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Check if device is mobile
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('scroll', checkScrollAndDevice);
    window.addEventListener('resize', checkScrollAndDevice);
    checkScrollAndDevice();

    return () => {
      window.removeEventListener('scroll', checkScrollAndDevice);
      window.removeEventListener('resize', checkScrollAndDevice);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className="min-h-screen transition-colors duration-700 overflow-hidden relative bg-[linear-gradient(135deg,#fce4ec_0%,#f3e5f5_50%,#e1f5fe_100%)] text-slate-800"
    >
      {/* 1. Loading Screen Component */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0714] text-white">
          <div className="relative flex flex-col items-center">
            {/* Pulsing heart loading loader */}
            <div className="w-20 h-20 rounded-full border border-pink-500/20 flex items-center justify-center shadow-[0_0_40px_rgba(236,72,153,0.3)] bg-pink-500/10 animate-pulse mb-6">
              <Heart className="w-10 h-10 text-pink-500 fill-pink-500 animate-bounce" />
            </div>

            {/* Title */}
            <h1 className="font-outfit text-3xl font-extrabold tracking-wider bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent mb-3">
              ❤️ Anchal & Krish ❤️
            </h1>

            {/* Rotating load messages */}
            <div className="flex items-center gap-2 text-pink-400 font-mono text-xs tracking-widest uppercase">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Opening Our Memories...</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Global Animated Background Layer */}
      <Background isDarkMode={isDarkMode} />

      {/* 4. Top Sticky Navigation Drawer */}
      <Navbar isDarkMode={isDarkMode} />

      {/* 5. Core Sections Mapping */}
      <main className="relative z-10 w-full overflow-hidden">
        {/* Hero Banner Section */}
        <Hero isDarkMode={isDarkMode} />

        {/* Story Section */}
        <Story isDarkMode={isDarkMode} />

        {/* Scroll counters stats Section */}
        <Counter isDarkMode={isDarkMode} />

        {/* Vertical Road timeline Section */}
        <Timeline isDarkMode={isDarkMode} />

        {/* Grid Masonry Photos Section */}
        <Gallery isDarkMode={isDarkMode} />

        {/* Flip Cards Grid Section */}
        <Memories isDarkMode={isDarkMode} />

        {/* Quotes Slider Section */}
        <Quotes isDarkMode={isDarkMode} />

        {/* Special Dear Anchal letter Section */}
        <Message isDarkMode={isDarkMode} />

        {/* Interactive Confetti/Balloons anniversary Section */}
        <Celebration isDarkMode={isDarkMode} />
      </main>

      {/* 6. Contact Form & Footer Section */}
      <Footer isDarkMode={isDarkMode} />

      {/* 7. Floating CD song player Component */}
      <MusicPlayer isDarkMode={isDarkMode} />

      {/* 8. Back to Top smooth scroll button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-40 p-3.5 rounded-full border shadow-2xl transition-all duration-500 focus:outline-none transform hover:-translate-y-1 hover:scale-110 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
        } ${
          isDarkMode
            ? 'bg-[#0f0a19]/90 border-pink-500/30 text-white hover:text-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.2)]'
            : 'bg-white border-pink-100 text-gray-700 hover:text-pink-500 shadow-[0_4px_20px_rgba(236,72,153,0.15)]'
        }`}
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5 animate-pulse" />
      </button>
    </div>
  );
}
