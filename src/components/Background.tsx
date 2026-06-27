import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  type: 'heart' | 'star' | 'circle' | 'sparkle';
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface BackgroundProps {
  isDarkMode: boolean;
}

export default function Background({ isDarkMode }: BackgroundProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate floating hearts, stars, and glowing circles
    const generated: Particle[] = Array.from({ length: 40 }).map((_, i) => {
      const types: ('heart' | 'star' | 'circle' | 'sparkle')[] = ['heart', 'star', 'circle', 'sparkle'];
      return {
        id: i,
        type: types[i % types.length],
        x: Math.random() * 100, // percentage
        y: Math.random() * 100, // percentage
        size: Math.random() * (types[i % types.length] === 'circle' ? 60 : 20) + 8,
        duration: Math.random() * 20 + 15, // seconds
        delay: Math.random() * -20, // offset start
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none select-none">
      {/* Dynamic Animated Gradient Blobs from Vibrant Palette Theme */}
      <div className="absolute inset-0 pointer-events-none transition-opacity duration-1000">
        {isDarkMode ? (
          <>
            <div className="absolute top-10 left-10 w-48 h-48 bg-pink-500/15 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '-4s' }}></div>
            <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-blue-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '-2s' }}></div>
          </>
        ) : (
          <div className="absolute inset-0 opacity-50">
            <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-300 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '-4s' }}></div>
            <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-200 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '-2s' }}></div>
          </div>
        )}
      </div>

      {/* Floating Elements Container */}
      <div className="absolute inset-0">
        {particles.map((p) => {
          // Render based on type
          if (p.type === 'heart') {
            return (
              <svg
                key={p.id}
                className="absolute text-pink-500/25 fill-current animate-float"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                }}
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            );
          } else if (p.type === 'star') {
            return (
              <svg
                key={p.id}
                className="absolute text-yellow-300/20 fill-current animate-float"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDuration: `${p.duration * 1.2}s`,
                  animationDelay: `${p.delay}s`,
                }}
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            );
          } else if (p.type === 'sparkle') {
            return (
              <svg
                key={p.id}
                className="absolute text-purple-300/30 fill-current animate-float"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDuration: `${p.duration * 0.8}s`,
                  animationDelay: `${p.delay}s`,
                }}
                viewBox="0 0 24 24"
              >
                <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
              </svg>
            );
          } else {
            // Glowing blur circle
            return (
              <div
                key={p.id}
                className="absolute rounded-full bg-purple-500/5 blur-[2px] animate-float"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDuration: `${p.duration * 1.5}s`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            );
          }
        })}
      </div>
    </div>
  );
}
