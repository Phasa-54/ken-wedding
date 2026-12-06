'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { couple, countdownPhotos } from '@/data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = couple.weddingDate.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

interface CountdownOverlayProps {
  onBack?: () => void;
  inline?: boolean;
}

export function CountdownOverlay({ onBack, inline = false }: CountdownOverlayProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${inline ? 'py-12' : 'min-h-screen'} flex flex-col relative overflow-hidden`}
      style={{ background: '#CCDECB' }}
    >
      {/* Paper grain */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Back button (only in overlay mode) */}
      {!inline && onBack && (
        <div className="relative z-10 p-6">
          <button
            onClick={onBack}
            className="text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
            style={{ color: '#b6a48c', fontFamily: 'serif' }}
          >
            ← Go Back
          </button>
        </div>
      )}

      {/* Subtle corner floral accent */}
      <Image
        src="/images/ornaments/peony%202.png"
        alt=""
        aria-hidden="true"
        width={130}
        height={130}
        className="absolute -bottom-6 -right-6 w-28 h-auto pointer-events-none select-none opacity-65"
        style={{ filter: 'drop-shadow(0 4px 10px rgba(85, 75, 57, 0.12))' }}
      />

      {/* Content */}
      <div className={`relative z-10 flex-1 flex flex-col items-center justify-center px-6 ${inline ? '' : 'pb-12'}`}>
        {/* Top flourish */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Image
            src="/images/ornaments/sage%20eucalyptus%20nowm.png"
            alt=""
            aria-hidden="true"
            width={64}
            height={64}
            className="w-14 h-14 object-contain pointer-events-none select-none"
            style={{ filter: 'drop-shadow(0 3px 6px rgba(85, 75, 57, 0.14))' }}
          />
          <p
            className="text-[10px] tracking-[0.4em] uppercase"
            style={{ color: '#b6a48c', fontFamily: 'serif' }}
          >
            Counting Down To
          </p>
          <h2
            className="text-3xl italic text-center"
            style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
          >
            {couple.groomName} &amp; {couple.brideName}
          </h2>
          <p
            className="text-sm tracking-widest font-medium"
            style={{ color: '#C9A49A', fontFamily: 'serif' }}
          >
            {couple.weddingDateFormatted}
          </p>
        </div>

        {/* Two framed photos between wedding date and countdown */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-xs mb-6">
          {countdownPhotos.slice(0, 2).map((src, i) => (
            <motion.div
              key={src + i}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Peony ornament peeking from behind top-left (i=0) or top-right (i=1) */}
              <Image
                src="/images/ornaments/peony%201.png"
                alt=""
                aria-hidden="true"
                width={100}
                height={100}
                className={`absolute -top-5 w-20 h-auto pointer-events-none select-none z-0 opacity-90 ${
                  i === 0 ? '-left-6 -scale-x-100' : '-right-6'
                }`}
                style={{ filter: 'drop-shadow(0 4px 8px rgba(85, 75, 57, 0.14))' }}
              />
              {/* Peony ornament peeking from behind bottom-left (i=0) or bottom-right (i=1) */}
              <Image
                src="/images/ornaments/peony%201.png"
                alt=""
                aria-hidden="true"
                width={100}
                height={100}
                className={`absolute -bottom-5 w-20 h-auto pointer-events-none select-none z-0 opacity-90 ${
                  i === 0 ? '-left-6 -scale-x-100' : '-right-6'
                }`}
                style={{ filter: 'drop-shadow(0 4px 8px rgba(85, 75, 57, 0.14))' }}
              />
              <div
                className="p-1.5 relative z-10"
                style={{
                  background: 'rgba(250, 248, 245, 0.85)',
                  border: '1px solid rgba(201, 164, 154, 0.55)',
                  boxShadow: '0 6px 18px rgba(182, 164, 140, 0.12)',
                }}
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: '4/5' }}>
                  <Image
                    src={src}
                    alt={`${couple.groomName} & ${couple.brideName}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 480px) 150px, 160px"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Countdown grid */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
          {units.map(({ label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center py-6 px-4 relative"
              style={{
                background: 'rgba(250, 248, 245, 0.72)',
                border: '1px solid rgba(201, 164, 154, 0.55)',
                boxShadow: '0 6px 18px rgba(182, 164, 140, 0.1)',
              }}
            >
              {/* Corner ornaments */}
              <span className="absolute top-1.5 left-1.5 text-[8px]" style={{ color: '#C9A49A' }}>✦</span>
              <span className="absolute top-1.5 right-1.5 text-[8px]" style={{ color: '#C9A49A' }}>✦</span>

              <span
                className="text-5xl font-bold tabular-nums"
                style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
              >
                {String(value).padStart(2, '0')}
              </span>
              <span
                className="text-[9px] tracking-[0.3em] uppercase mt-2 font-semibold"
                style={{ color: '#C9A49A', fontFamily: 'serif' }}
              >
                {label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="mt-10 text-center text-sm italic max-w-xs"
          style={{ color: '#b6a48c', fontFamily: 'Georgia, serif', opacity: 0.85 }}
        >
          &ldquo;Every second brings us closer to forever&rdquo;
        </p>

        {/* Floral decoration */}
        <div className="mt-8 flex items-center gap-4 w-40">
          <div className="h-px flex-1" style={{ background: '#C9A49A' }} />
          <span style={{ color: '#C9A49A' }}>✿</span>
          <div className="h-px flex-1" style={{ background: '#C9A49A' }} />
        </div>
      </div>
    </motion.div>
  );
}
