'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WaxSeal } from './svg/WaxSeal';
import { couple } from '@/data/weddingData';

interface EnvelopeCoverProps {
  guestName: string;
  onStartOpen?: () => void;
  onOpen: () => void;
}

export function EnvelopeCover({ guestName, onStartOpen, onOpen }: EnvelopeCoverProps) {
  const [phase, setPhase] = useState<'closed' | 'flap-opening' | 'card-rising' | 'done'>('closed');

  const handleOpen = () => {
    if (phase !== 'closed') return;
    onStartOpen?.();
    setPhase('flap-opening');
    setTimeout(() => setPhase('card-rising'), 700);
    setTimeout(() => {
      setPhase('done');
      onOpen();
    }, 1550);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6"
          style={{
            background: 'linear-gradient(145deg, #EFE9DD 0%, #E2D8C5 55%, #D5C8AE 100%)',
          }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5 }}
        >
          {/* Paper grain overlay */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Envelope + CTA wrapper */}
          <div className="relative w-full max-w-[340px] flex flex-col items-center" style={{ perspective: '1200px' }}>
            {/* Envelope stage */}
            <div
              className="relative w-full"
              style={{ height: 256 }}
            >
              {/* 1. Envelope Back Interior (dark olive) */}
              <div
                className="absolute inset-0 rounded-[4px]"
                style={{
                  background: '#4E531B',
                  boxShadow: '0 22px 55px rgba(44, 42, 41, 0.32)',
                }}
              />

              {/* 2. Inner Burgundy Invitation Card — hidden inside pocket until card-rising */}
              <motion.div
                className="absolute left-4 right-4 rounded-[3px] flex flex-col items-center justify-center gap-1.5 px-4"
                style={{
                  top: 14,
                  height: 210,
                  background: 'linear-gradient(155deg, #6E1E2B 0%, #5E1924 100%)',
                  border: '1px solid rgba(212, 175, 55, 0.45)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
                  zIndex: phase === 'card-rising' ? 25 : 5,
                }}
                initial={{ y: 0, opacity: 0 }}
                animate={
                  phase === 'card-rising'
                    ? { y: -125, opacity: 1 }
                    : phase === 'flap-opening'
                      ? { y: -8, opacity: 1 }
                      : { y: 0, opacity: 0 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  className="text-[9px] tracking-[0.3em] uppercase"
                  style={{ color: '#D4AF37', fontFamily: 'var(--font-serif)' }}
                >
                  Wedding Invitation
                </p>
                <p
                  className="text-lg italic"
                  style={{ color: '#FAF7F2', fontFamily: 'var(--font-serif)' }}
                >
                  {couple.groomName} &amp; {couple.brideName}
                </p>
                <p
                  className="text-[10px] tracking-[0.2em]"
                  style={{ color: 'rgba(243, 239, 234, 0.75)', fontFamily: 'var(--font-serif)' }}
                >
                  {couple.weddingDateFormatted}
                </p>
              </motion.div>

              {/* 3. Envelope Front Pocket (opaque SVG/CSS folds so nothing bleeds through) */}
              <div
                className="absolute inset-0 rounded-[4px] overflow-hidden"
                style={{ zIndex: 20 }}
              >
                <svg
                  viewBox="0 0 340 256"
                  className="w-full h-full block"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="envPocketLeft" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#6F752A" />
                      <stop offset="100%" stopColor="#5D6221" />
                    </linearGradient>
                    <linearGradient id="envPocketRight" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#696E27" />
                      <stop offset="100%" stopColor="#585D1F" />
                    </linearGradient>
                    <linearGradient id="envPocketBottom" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#72782C" />
                      <stop offset="100%" stopColor="#606523" />
                    </linearGradient>
                  </defs>
                  {/* Left fold */}
                  <polygon points="0,0 170,132 0,256" fill="url(#envPocketLeft)" />
                  {/* Right fold */}
                  <polygon points="340,0 170,132 340,256" fill="url(#envPocketRight)" />
                  {/* Bottom fold */}
                  <polygon points="0,256 170,122 340,256" fill="url(#envPocketBottom)" />
                  {/* Subtle fold seam lines */}
                  <polyline
                    points="0,256 170,122 340,256"
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.22)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Recipient tag neatly anchored on bottom pocket */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center px-4">
                  <div
                    className="px-5 py-2 rounded-[3px] text-center"
                    style={{
                      background: 'rgba(44, 42, 41, 0.22)',
                      border: '1px solid rgba(212, 175, 55, 0.38)',
                      backdropFilter: 'blur(2px)',
                    }}
                  >
                    <p
                      className="text-[9px] tracking-[0.26em] uppercase"
                      style={{ color: '#D4AF37', fontFamily: 'var(--font-serif)' }}
                    >
                      Specially for
                    </p>
                    <p
                      className="text-sm italic mt-0.5"
                      style={{ color: '#FAF7F2', fontFamily: 'var(--font-serif)' }}
                    >
                      {guestName}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Top Envelope Flap (rotates open in 3D) */}
              <motion.div
                className="absolute top-0 left-0 right-0"
                style={{
                  height: 146,
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: phase === 'card-rising' ? 10 : 30,
                }}
                animate={
                  phase === 'flap-opening' || phase === 'card-rising'
                    ? { rotateX: -180 }
                    : { rotateX: 0 }
                }
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <svg
                  viewBox="0 0 340 146"
                  className="w-full h-full block"
                  style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.22))' }}
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="envTopFlap" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6B7028" />
                      <stop offset="100%" stopColor="#595E1F" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 340,0 170,138" fill="url(#envTopFlap)" />
                  <polyline
                    points="0,0 170,138 340,0"
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.28)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Top label on flap */}
                <div className="absolute top-4 left-0 right-0 flex flex-col items-center gap-0.5 pointer-events-none">
                  <p
                    className="text-[9px] tracking-[0.28em] uppercase"
                    style={{ color: '#D4AF37', fontFamily: 'var(--font-serif)' }}
                  >
                    You&apos;ve Got Mail From
                  </p>
                  <p
                    className="text-base italic font-semibold"
                    style={{ color: '#FAF7F2', fontFamily: 'var(--font-serif)', letterSpacing: '0.06em' }}
                  >
                    {couple.groomName} &amp; {couple.brideName}
                  </p>
                </div>
              </motion.div>

              {/* 5. Center Embossed Wax Seal */}
              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Open invitation"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                style={{ top: 132, zIndex: 40 }}
                animate={
                  phase === 'flap-opening' || phase === 'card-rising'
                    ? { opacity: 0, scale: 0.6 }
                    : { opacity: 1, scale: 1 }
                }
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <div style={{ filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.35))' }}>
                  <WaxSeal monogram={couple.monogram} size={76} />
                </div>
              </motion.button>

              {/* Postage stamp decoration */}
              <div
                className="absolute -top-3 -right-2 w-10 h-12 flex flex-col items-center justify-center rotate-6 pointer-events-none"
                style={{
                  zIndex: 35,
                  background: '#5E1924',
                  border: '2px solid #D4AF37',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
                }}
              >
                <span style={{ fontSize: 14 }}>🌿</span>
                <span className="text-[6px] tracking-widest mt-0.5" style={{ color: '#D4AF37' }}>
                  ITALY
                </span>
              </div>
            </div>

            {/* 6. Pulsing CTA Button cleanly below the envelope */}
            <motion.button
              type="button"
              onClick={handleOpen}
              className="mt-8 w-full py-3.5 rounded-[3px] cursor-pointer"
              style={{
                background: '#5E1924',
                border: '1px solid #D4AF37',
                boxShadow: '0 8px 24px rgba(94, 25, 36, 0.28)',
              }}
              animate={
                phase === 'closed'
                  ? {
                      boxShadow: [
                        '0 0 0 0 rgba(212, 175, 55, 0.45)',
                        '0 0 0 10px rgba(212, 175, 55, 0)',
                        '0 0 0 0 rgba(212, 175, 55, 0)',
                      ],
                    }
                  : {}
              }
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span
                className="text-[11px] tracking-[0.32em] uppercase font-medium"
                style={{ color: '#FAF7F2', fontFamily: 'var(--font-serif)' }}
              >
                {phase === 'closed' ? '✦  Click to Open  ✦' : 'Opening Invitation...'}
              </span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
