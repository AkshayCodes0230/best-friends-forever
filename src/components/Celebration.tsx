import React, { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Heart, Sparkles, Star } from 'lucide-react';

interface ConfettiParticle {
  x: number;
  y: number;
  size: number;
  color: string;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
}

interface CelebrationProps {
  isDarkMode: boolean;
}

export default function Celebration({ isDarkMode }: CelebrationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    // Detect visibility to trigger celebration
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasTriggered]);

  // Confetti Animation Loop
  useEffect(() => {
    if (!hasTriggered) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const colors = [
      '#ec4899', // pink-500
      '#a855f7', // purple-500
      '#3b82f6', // blue-500
      '#eab308', // yellow-500
      '#10b981', // green-500
      '#f43f5e', // rose-500
    ];

    const particles: ConfettiParticle[] = [];
    const particleCount = 150;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles (spawn burst from bottom center or random top)
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 50,
        y: canvas.height - 20, // start at bottom center
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 15,
        speedY: -Math.random() * 15 - 10, // shoot up
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
      });
    }

    // Spawn some continuous falling ones from top too
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Gravity effect
        p.speedY += 0.25;
        // Slow down horizontal velocity
        p.speedX *= 0.98;

        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        // Recycle particles that fall off bottom or sides
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
          p.speedY = Math.random() * 3 + 2;
          p.speedX = (Math.random() - 0.5) * 3;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [hasTriggered]);

  return (
    <section
      id="celebration"
      ref={containerRef}
      className="py-24 relative max-w-6xl mx-auto px-6 overflow-hidden rounded-3xl"
    >
      {/* Absolute Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      <ScrollReveal animation="zoom-in" delay={100}>
        <div
          className={`relative p-8 sm:p-16 rounded-3xl overflow-hidden text-center transition-all duration-500 shadow-2xl flex flex-col items-center ${
            isDarkMode
              ? 'glass-panel border-pink-500/20 text-white shadow-[0_0_50px_rgba(236,72,153,0.15)] bg-gradient-to-br from-pink-500/10 via-purple-600/5 to-[#0f0a19]'
              : 'glass-panel-light border-pink-200 text-gray-800 bg-white/95 shadow-[0_12px_40px_rgba(236,72,153,0.08)]'
          }`}
        >
          {/* Glowing particle sparkles */}
          <div className="absolute top-[10%] left-[10%] text-pink-500/40 animate-float pointer-events-none">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="absolute bottom-[10%] right-[10%] text-yellow-500/30 animate-float pointer-events-none" style={{ animationDelay: '-2s' }}>
            <Star className="w-6 h-6 fill-current" />
          </div>

          {/* Balloon SVGs floating on sides */}
          <div className="absolute left-[5%] bottom-[15%] w-12 h-20 opacity-20 sm:opacity-40 animate-float pointer-events-none">
            <svg viewBox="0 0 50 100" className="w-full h-full text-pink-500 fill-current">
              <ellipse cx="25" cy="30" rx="20" ry="25" />
              <path d="M25,55 L25,90 M25,55 L20,60 L30,60 Z" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div className="absolute right-[5%] top-[15%] w-12 h-20 opacity-20 sm:opacity-40 animate-float pointer-events-none" style={{ animationDelay: '-3s' }}>
            <svg viewBox="0 0 50 100" className="w-full h-full text-purple-500 fill-current">
              <ellipse cx="25" cy="30" rx="18" ry="23" />
              <path d="M25,53 L25,88 M25,53 L21,58 L29,58 Z" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>

          <div className="max-w-2xl mx-auto relative z-20">
            {/* Celebration Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-500 font-mono text-xs uppercase tracking-widest mb-6 animate-bounce-slow">
              <Sparkles className="w-4 h-4 fill-pink-500/20 animate-spin" style={{ animationDuration: '6s' }} />
              Milestone Celebration
            </div>

            {/* Main Header */}
            <h2 className="font-outfit text-3xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tight leading-none text-glow-pink select-none">
              🎉 Happy 1 Year of
              <span className="block mt-2 bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
                Friendship! 🎉
              </span>
            </h2>

            {/* Celebration Subtitle */}
            <p className={`font-serif text-lg sm:text-xl md:text-2xl italic leading-relaxed mb-10 max-w-xl mx-auto ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              &ldquo;Anchal & Krish: 365 days of sharing dreams, shouting in joy, holding shields, and staying side-by-side.&rdquo;
            </p>

            {/* Cute Glowing Interactive Button */}
            <button
              onClick={() => {
                // Manually re-trigger a burst of confetti!
                setHasTriggered(false);
                setTimeout(() => setHasTriggered(true), 50);
              }}
              className="px-8 py-3.5 rounded-full font-outfit font-bold tracking-wider hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-[0_0_25px_rgba(236,72,153,0.5)] focus:outline-none flex items-center gap-2 mx-auto cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-current animate-pulse" />
              <span>Celebrate Again!</span>
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
