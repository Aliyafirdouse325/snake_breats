import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ tracks }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback error:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    let nextIndex = direction === 'next' ? currentTrackIndex + 1 : currentTrackIndex - 1;
    if (nextIndex >= tracks.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = tracks.length - 1;
    
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
    setProgress(0);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback error:", e));
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const onEnded = () => {
      handleSkip('next');
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentTrackIndex]);

  return (
    <div id="music-player" className="w-full max-w-[500px] p-6 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden group">
      {/* Visualizer Background Mock */}
      <div className="absolute bottom-0 left-0 w-full flex items-end justify-center gap-1 h-32 opacity-20 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 bg-cyan-400"
            animate={{
              height: isPlaying ? [10, Math.random() * 80 + 20, 10] : 10
            }}
            transition={{
              repeat: Infinity,
              duration: 0.5 + Math.random(),
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <audio ref={audioRef} />
      
      <div className="flex items-center gap-6 relative z-10">
        <div className="relative w-24 h-24 flex-shrink-0">
          <motion.img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className={`w-full h-full rounded-lg object-cover shadow-[0_0_20px_rgba(0,0,0,0.5)] ${isPlaying ? 'animate-spin-slow' : ''}`}
            style={{ borderRadius: isPlaying ? '50%' : '12px' }}
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-full border-2 border-white/20" />
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-bold text-white truncate">{currentTrack.title}</h3>
          <p className="text-cyan-400 text-sm mb-4">{currentTrack.artist}</p>
          
          <div className="flex items-center gap-4">
            <button 
              id="skip-back"
              onClick={() => handleSkip('prev')}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <SkipBack size={24} />
            </button>
            
            <button
              id="play-pause"
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center bg-cyan-500 rounded-full text-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_#06b6d4]"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            
            <button 
              id="skip-forward"
              onClick={() => handleSkip('next')}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <SkipForward size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 relative z-10">
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">AI Music Demo</span>
            <div className="flex items-center gap-1 text-cyan-400">
                <Volume2 size={12} />
                <span className="text-[10px] font-bold">HQ</span>
            </div>
        </div>
      </div>
    </div>
  );
};
