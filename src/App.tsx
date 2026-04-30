/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Gamepad2, Trophy, Disc } from 'lucide-react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Track } from './types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI-Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'Cyber Rain',
    artist: 'Neural Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '3',
    title: 'Digital Dream',
    artist: 'Silicon Soul',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/digital/400/400',
  },
];

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s', backgroundColor: '#d946ef' }} />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Stats & Info */}
        <motion.div 
          className="lg:col-span-4 flex flex-col gap-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div id="hero-section">
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-2 italic">
              NEON<br />
              <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">SNAKE</span>
            </h1>
            <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">Rhythmic Arcade Experience v1.0</p>
          </div>

          <div id="stats-panel" className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="text-yellow-400" />
              <h2 className="text-xl font-bold uppercase tracking-wider">Score Board</h2>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-end">
                <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Current Run</span>
                <span className="text-4xl font-black text-cyan-400 font-mono">{score.toString().padStart(4, '0')}</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full mt-2">
                <div 
                  className="h-full bg-cyan-400 transition-all duration-500 shadow-[0_0_10px_#22d3ee]" 
                  style={{ width: `${Math.min((score / 1000) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div id="controls-hint" className="hidden lg:flex flex-col gap-3 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-2">
              <Gamepad2 className="text-fuchsia-500" />
              <h2 className="text-sm font-bold uppercase tracking-wider">Controls</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[10px] font-mono uppercase tracking-widest text-gray-400">
              <div className="flex flex-col gap-1">
                <span className="text-white">Arrows</span>
                <span>Navigate</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white">Space</span>
                <span>Pause</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center: Snake Game */}
        <motion.div 
          className="lg:col-span-8 xl:col-span-8 flex flex-col items-center justify-center gap-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative w-full max-w-[500px]">
            <div className="absolute -top-6 -right-6 flex items-center gap-2 px-3 py-1 bg-fuchsia-500 rounded-full text-[10px] font-bold uppercase tracking-tighter animate-bounce z-30">
              <Disc size={12} /> Live Beat
            </div>
            <SnakeGame onScoreChange={setScore} />
          </div>

          <motion.div 
            className="w-full flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <MusicPlayer tracks={DUMMY_TRACKS} />
          </motion.div>
        </motion.div>
      </div>

      {/* Footer Info */}
      <footer className="mt-12 text-[10px] uppercase tracking-[0.3em] text-gray-700 flex flex-col items-center gap-2">
        <div className="flex items-center gap-4">
          <span>AI Generated Rhythms</span>
          <span className="w-1 h-1 bg-gray-700 rounded-full" />
          <span>Synthwave Aesthetic</span>
        </div>
        <p>© 2026 NEON BEATS ARCADE</p>
      </footer>
    </div>
  );
}

