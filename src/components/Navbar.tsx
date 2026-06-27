import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { HEADER_CONFIG } from '../config';

interface NavbarProps {
  isDarkMode: boolean;
}

const MENU_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Our Story', id: 'story' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Timeline', id: 'timeline' },
  { label: 'Memories', id: 'memories' },
  { label: 'Message', id: 'message' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar({ isDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle Scroll to add background and detect active section
  useEffect(() => {
    const handleScroll = () => {
      // Background effect
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active Section highlights
      const scrollPosition = window.scrollY + 120; // offset for nav height

      for (const item of MENU_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <nav
      id="app-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? 'bg-[#0f0a19]/85 backdrop-blur-md border-b border-white/5 py-4 shadow-lg'
            : 'bg-white/85 backdrop-blur-md border-b border-black/5 py-4 shadow-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 group focus:outline-none"
        >
          <Heart className="w-6 h-6 text-pink-500 fill-pink-500/20 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-outfit font-bold text-xl tracking-wider select-none bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
            {HEADER_CONFIG.logoText}
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-sans text-sm font-medium transition-all duration-300 relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? 'text-pink-500 font-semibold'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-pink-500'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex items-center gap-4 lg:hidden">
          {/* Hamburger Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg transition-all duration-300 focus:outline-none ${
              isDarkMode ? 'text-white hover:bg-white/5' : 'text-gray-800 hover:bg-gray-100'
            }`}
            aria-label="Open Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-30 transition-all duration-300 transform ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        } ${isDarkMode ? 'bg-[#0d0714]' : 'bg-white'}`}
      >
        <div className="flex flex-col p-8 gap-6 h-full justify-center items-center">
          {MENU_ITEMS.map((item, index) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-outfit text-2xl font-semibold transition-all duration-300 ${
                activeSection === item.id
                  ? 'text-pink-500 scale-105'
                  : isDarkMode
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-600 hover:text-pink-500'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
