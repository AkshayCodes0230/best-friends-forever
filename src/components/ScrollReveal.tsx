import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'zoom-in' | 'scale-up';
  delay?: number; // millisecond delay
  duration?: number; // animation duration in ms (optional)
  className?: string;
  key?: React.Key;
}

export default function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  duration,
  className = '',
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once it's visible, we can unobserve if we want it to stay animated
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15, // trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px', // slight negative bottom margin to feel more responsive
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const getAnimationClass = () => {
    switch (animation) {
      case 'fade-up':
        return 'reveal-fade-up';
      case 'fade-left':
        return 'reveal-fade-left';
      case 'fade-right':
        return 'reveal-fade-right';
      case 'zoom-in':
        return 'reveal-zoom-in';
      case 'scale-up':
        return 'reveal-scale-up';
      default:
        return 'reveal-fade-up';
    }
  };

  const style: React.CSSProperties = {
    transitionDelay: `${delay}ms`,
    ...(duration ? { transitionDuration: `${duration}ms` } : {}),
  };

  return (
    <div
      ref={elementRef}
      className={`reveal ${getAnimationClass()} ${isVisible ? 'active' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
