import React, { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Calendar, Heart, Camera, Smile, MessageCircle } from 'lucide-react';
import { STATS_CONFIG } from '../config';

interface CounterItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  isDarkMode: boolean;
  duration?: number; // ms
}

function CounterItem({ icon, value, label, isDarkMode, duration = 2000 }: CounterItemProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Parse numerical target if possible (e.g. "365" -> 365, "150+" -> 150)
  const numericMatch = value.match(/\d+/);
  const numericTarget = numericMatch ? parseInt(numericMatch[0], 10) : null;
  const suffix = numericTarget !== null ? value.replace(numericMatch![0], '') : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    if (numericTarget === null) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const end = numericTarget;
    if (start === end) {
      setDisplayValue(value);
      return;
    }

    const totalSteps = 60;
    const stepTime = Math.max(Math.floor(duration / totalSteps), 15);
    const increment = Math.ceil(end / totalSteps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(`${end}${suffix}`);
        clearInterval(timer);
      } else {
        setDisplayValue(`${start}${suffix}`);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, numericTarget, suffix, value, duration]);

  return (
    <div
      ref={elementRef}
      className={`relative p-8 rounded-2xl flex flex-col items-center justify-center transition-all duration-500 overflow-hidden ${
        isDarkMode
          ? 'glass-card text-white hover:bg-white/10 border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.2)]'
          : 'glass-card-light text-gray-800 hover:bg-white/95 border-pink-100 shadow-[0_10px_30px_rgba(236,72,153,0.05)]'
      }`}
    >
      {/* Decorative colored glow inside the card */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-full blur-xl pointer-events-none" />

      <div className="mb-4 text-pink-500 transform hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      <div className="font-outfit text-4xl sm:text-5xl font-black mb-2 tracking-tight bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
        {displayValue}
      </div>

      <div className={`font-sans font-medium text-xs sm:text-sm tracking-wide uppercase text-center ${
        isDarkMode ? 'text-gray-300' : 'text-gray-600'
      }`}>
        {label}
      </div>
    </div>
  );
}

interface CounterProps {
  isDarkMode: boolean;
}

export default function Counter({ isDarkMode }: CounterProps) {
  // Map icons based on stat labels or index
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Calendar className="w-10 h-10" />;
      case 1:
        return <Heart className="w-10 h-10" />;
      case 2:
        return <Camera className="w-10 h-10" />;
      case 3:
      default:
        return <MessageCircle className="w-10 h-10" />;
    }
  };

  return (
    <section id="counter" className="py-20 relative max-w-7xl mx-auto px-6">
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Our Journey In{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS_CONFIG.map((stat, index) => (
          <ScrollReveal key={index} animation="zoom-in" delay={(index + 1) * 100}>
            <CounterItem
              icon={getIcon(index)}
              value={stat.value}
              label={stat.label}
              isDarkMode={isDarkMode}
            />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
