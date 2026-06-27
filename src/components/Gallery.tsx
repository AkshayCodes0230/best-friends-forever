import React, { useState, useEffect, useCallback } from 'react';
import ScrollReveal from './ScrollReveal';
import { ChevronLeft, ChevronRight, X, ZoomIn, Play, Pause } from 'lucide-react';
import { GALLERY_CONFIG } from '../config';

interface GalleryProps {
  isDarkMode: boolean;
}

export default function Gallery({ isDarkMode }: GalleryProps) {
  const [imgSources, setImgSources] = useState<{ [key: number]: string }>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(false);

  // Initialize source mappings with local files first
  useEffect(() => {
    const initial: { [key: number]: string } = {};
    GALLERY_CONFIG.forEach((img) => {
      initial[img.id] = img.localSrc;
    });
    setImgSources(initial);
  }, []);

  // Handle image load error to fall back gracefully to premium Unsplash
  const handleImageError = (id: number, fallback: string) => {
    setImgSources((prev) => ({
      ...prev,
      [id]: fallback,
    }));
  };

  const handleNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_CONFIG.length));
    }
  }, [lightboxIndex]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + GALLERY_CONFIG.length) % GALLERY_CONFIG.length));
    }
  }, [lightboxIndex]);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
    setIsPlayingSlideshow(false);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev, handleClose]);

  // Slideshow play/pause effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingSlideshow && lightboxIndex !== null) {
      interval = setInterval(() => {
        handleNext();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlayingSlideshow, lightboxIndex, handleNext]);

  return (
    <section id="gallery" className="py-24 relative max-w-7xl mx-auto px-6 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[35%] right-0 w-[400px] h-[400px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Heading */}
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Our Memory{' '}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className={`max-w-md mx-auto text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            A visual anthology of our smiles. Simply upload your photos into{' '}
            <code className="font-mono text-pink-500 px-1.5 py-0.5 rounded bg-pink-500/10 text-xs">public/images/</code> as{' '}
            <code className="font-mono text-purple-400 text-xs">photo1.jpg</code> to{' '}
            <code className="font-mono text-purple-400 text-xs">photo8.jpg</code> to replace!
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>
      </ScrollReveal>

      {/* Masonry-style Columns */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
        {GALLERY_CONFIG.map((img, index) => {
          const currentSrc = imgSources[img.id] || img.localSrc;
          return (
            <ScrollReveal
              key={img.id}
              animation="scale-up"
              delay={index * 100}
              className="break-inside-avoid relative rounded-2xl overflow-hidden group shadow-lg cursor-pointer"
            >
              <div
                onClick={() => setLightboxIndex(index)}
                className="relative overflow-hidden rounded-2xl group-hover:shadow-[0_0_25px_rgba(236,72,153,0.3)] transition-all duration-300"
              >
                {/* Image */}
                <img
                  src={currentSrc}
                  alt={img.title}
                  loading="lazy"
                  onError={() => handleImageError(img.id, img.fallbackSrc)}
                  className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-108 transition-all duration-500"
                />

                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-outfit text-white font-bold tracking-wide text-base">
                        {img.title}
                      </h3>
                      <ZoomIn className="w-4 h-4 text-pink-400" />
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed font-light line-clamp-2">
                      {img.caption}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col justify-between p-6 select-none animate-fadeIn">
          {/* Top Bar Actions */}
          <div className="flex items-center justify-between w-full max-w-7xl mx-auto z-10">
            <div className="text-white">
              <span className="font-mono text-sm tracking-wider">
                {lightboxIndex + 1} / {GALLERY_CONFIG.length}
              </span>
            </div>

            {/* Slideshow & Close Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsPlayingSlideshow(!isPlayingSlideshow)}
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-all focus:outline-none flex items-center gap-2"
                title={isPlayingSlideshow ? 'Pause Slideshow' : 'Start Slideshow'}
              >
                {isPlayingSlideshow ? (
                  <>
                    <Pause className="w-5 h-5 text-pink-400 fill-current" />
                    <span className="hidden sm:inline text-xs font-mono">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 text-sky-400 fill-current" />
                    <span className="hidden sm:inline text-xs font-mono">Autoplay</span>
                  </>
                )}
              </button>

              <button
                onClick={handleClose}
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-all focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Core Slider Stage */}
          <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4">
            {/* Left Control Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-0 md:left-4 z-10 p-3 sm:p-4 rounded-full bg-black/40 hover:bg-black/60 text-white hover:text-pink-400 border border-white/10 transition-all duration-300 focus:outline-none"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Stage Center Image */}
            <div className="relative max-h-[70vh] sm:max-h-[80vh] max-w-[90vw] flex flex-col items-center">
              <img
                src={imgSources[GALLERY_CONFIG[lightboxIndex].id] || GALLERY_CONFIG[lightboxIndex].localSrc}
                alt={GALLERY_CONFIG[lightboxIndex].title}
                className="max-h-[65vh] sm:max-h-[72vh] max-w-[85vw] md:max-w-[70vw] object-contain rounded-2xl shadow-2xl border border-white/10 animate-scaleUp"
              />
            </div>

            {/* Right Control Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-0 md:right-4 z-10 p-3 sm:p-4 rounded-full bg-black/40 hover:bg-black/60 text-white hover:text-pink-400 border border-white/10 transition-all duration-300 focus:outline-none"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>

          {/* Bottom Caption Board */}
          <div className="text-center max-w-2xl mx-auto w-full z-10 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-2xl mb-4">
            <h3 className="font-outfit text-white font-extrabold text-xl sm:text-2xl tracking-wide mb-2">
              {GALLERY_CONFIG[lightboxIndex].title}
            </h3>
            <p className="text-gray-300 text-sm font-light leading-relaxed">
              {GALLERY_CONFIG[lightboxIndex].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
