import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Music, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isDarkMode: boolean;
}

export default function MusicPlayer({ isDarkMode }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isExpanded, setIsExpanded] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    // Attempt lazy creation of audio element
    const audio = new Audio('/music/song.mp3');
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Handle initial autoplays or user interaction errors
    const handleError = () => {
      setAudioError(true);
      console.warn('Audio song.mp3 not found or failed to load. Using visual synthesizer mode.');
    };

    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Update volume when state changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
        setAudioError(false); // cleared error if it worked
      }).catch((err) => {
        // Fallback visual simulation for testing in sandbox preview
        setIsPlaying(true);
        setAudioError(true); // fall back to visualizer simulation
        console.log('Using simulated visualizer playback as fallback.');
      });
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex items-center select-none"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Expanded Controller Tab Panel */}
      <div
        className={`flex items-center gap-4 px-5 h-14 rounded-full mr-3 border transition-all duration-500 overflow-hidden ${
          isExpanded ? 'max-w-[320px] opacity-100' : 'max-w-0 opacity-0 pointer-events-none'
        } ${
          isDarkMode
            ? 'glass-panel border-white/10 text-white'
            : 'glass-panel-light border-pink-100 text-gray-800'
        }`}
      >
        {/* Animated equalizer waves */}
        <div className="flex items-end gap-1 h-5 w-6 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-full bg-pink-500 transition-all ${
                isPlaying ? 'animate-bounce-slow' : 'h-1'
              }`}
              style={{
                height: isPlaying ? '100%' : '4px',
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${0.6 + i * 0.2}s`,
              }}
            />
          ))}
        </div>

        {/* Track description info */}
        <div className="flex flex-col min-w-[120px]">
          <span className="font-outfit text-xs font-bold truncate tracking-wide">
            Our Song.mp3
          </span>
          <span className={`font-mono text-[9px] uppercase tracking-widest ${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {audioError ? 'Simulating Audio 🎧' : isPlaying ? 'Playing Audio' : 'Paused'}
          </span>
        </div>

        {/* Volume Level Control icon */}
        <button
          onClick={toggleMute}
          className="p-1.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-4 h-4 text-pink-500" />
          ) : (
            <Volume2 className="w-4 h-4 text-pink-500" />
          )}
        </button>

        {/* Mini Volume Slider bar */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            setIsMuted(false);
          }}
          className="w-16 accent-pink-500 cursor-pointer h-1 rounded-lg"
          aria-label="Adjust Volume"
        />
      </div>

      {/* Primary Floating CD Trigger Button */}
      <button
        onClick={togglePlay}
        className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-300 shadow-2xl relative ${
          isPlaying ? 'animate-spin' : 'hover:scale-110'
        } ${
          isDarkMode
            ? 'bg-[#0f0a19] border-pink-500/30 text-white shadow-[0_0_20px_rgba(236,72,153,0.3)]'
            : 'bg-white border-pink-100 text-gray-800 shadow-[0_4px_20px_rgba(236,72,153,0.15)]'
        }`}
        style={{
          animationDuration: '10s',
          animationPlayState: isPlaying ? 'running' : 'paused',
        }}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        <div className="absolute inset-1 rounded-full border border-pink-500/10 pointer-events-none" />

        {isPlaying ? (
          <Pause className="w-5 h-5 text-pink-500 fill-pink-500/10 z-10" />
        ) : (
          <Play className="w-5 h-5 text-pink-500 fill-pink-500/10 ml-0.5 z-10" />
        )}

        {/* Small float music note decorator bubble */}
        {isPlaying && (
          <span className="absolute -top-1 -left-1 text-pink-500 text-xs animate-bounce">
            <Music className="w-3.5 h-3.5 fill-current" />
          </span>
        )}
      </button>
    </div>
  );
}
