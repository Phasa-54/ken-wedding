'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { VinylDisc } from './svg/VinylDisc';
import { couple } from '@/data/weddingData';

interface VinylPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function VinylPlayer({ isPlaying, onToggle }: VinylPlayerProps) {
  return (
    <motion.button
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 }}
      className="fixed top-4 right-4 z-50 flex flex-col items-center gap-1 group cursor-pointer"
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
    >
      {/* Disc container */}
      <div className="relative">
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { duration: 2, ease: 'linear', repeat: Infinity }
              : { duration: 0.5 }
          }
        >
          <VinylDisc size={48} monogram={couple.monogram} />
        </motion.div>
        {/* Play/pause overlay */}
        <AnimatePresence mode="wait">
          {!isPlaying && (
            <motion.div
              key="play-icon"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-4 h-4 bg-[#CCDECB] rounded-full flex items-center justify-center shadow">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="#896c4a">
                  <polygon points="2,1 7,4 2,7" />
                </svg>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Micro-label */}
      <span
        className="text-[9px] tracking-widest uppercase"
        style={{ color: '#896c4a', fontFamily: 'serif' }}
      >
        {isPlaying ? 'Now Playing' : 'Tap to Play'}
      </span>
    </motion.button>
  );
}
