'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Clock, ChevronRight } from 'lucide-react';
import { ScallopedCardOutline } from './svg/ScallopedCard';
import { PearlChain } from './svg/PearlChain';
import { WaxSeal } from './svg/WaxSeal';
import { Dahlia, CallaLily, HangingAmaranthus, FloralSprig } from './svg/BotanicalCollage';
import {
  couple,
  schedule,
  dressCode,
  storyMilestones,
} from '@/data/weddingData';

type SectionView = 'main' | 'countdown' | 'details' | 'story' | 'rsvp';

interface ScrapbookMainProps {
  guestName: string;
  onNavigate: (section: SectionView) => void;
}

// Individual polaroid card
function PolaroidCard({
  image,
  caption,
  year,
  tilt,
  delay = 0,
}: {
  image: string;
  caption: string;
  year: string;
  tilt: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: tilt - 5 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      viewport={{ once: true, margin: '-40px' }}
      className="relative"
      style={{
        background: '#FAF7F2',
        padding: '10px 10px 32px',
        boxShadow: '2px 4px 20px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.1)',
        transform: `rotate(${tilt}deg)`,
      }}
    >
      <div className="relative w-full" style={{ aspectRatio: '4/5' }}>
        <Image
          src={image}
          alt={caption}
          fill
          className="object-cover"
          sizes="(max-width: 480px) 160px, 180px"
        />
        {/* Film grain overlay on photo */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
      {/* Caption area */}
      <div className="mt-2 text-center">
        <p
          className="text-[8px] tracking-widest uppercase mb-1"
          style={{ color: '#6B7028', fontFamily: 'serif' }}
        >
          {year}
        </p>
        <p
          className="text-[11px] italic leading-tight"
          style={{ color: '#2C2A29', fontFamily: 'Georgia, serif' }}
        >
          {caption}
        </p>
      </div>
    </motion.div>
  );
}

// Navigation cutout button
function CutoutNav({
  label,
  sublabel,
  color,
  accentColor,
  onClick,
  emoji,
}: {
  label: string;
  sublabel: string;
  color: string;
  accentColor: string;
  onClick: () => void;
  emoji: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, rotate: 0.5 }}
      whileTap={{ scale: 0.97 }}
      className="w-full relative flex items-center justify-between p-5 overflow-hidden"
      style={{
        background: color,
        boxShadow: '2px 4px 16px rgba(0,0,0,0.15)',
      }}
    >
      {/* Tape decoration */}
      <div
        className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-4 opacity-60"
        style={{ background: '#D4AF37', transform: 'translateX(-50%) rotate(-1deg)' }}
      />

      <div className="flex flex-col items-start gap-1">
        <span
          className="text-[9px] tracking-[0.3em] uppercase"
          style={{ color: accentColor, fontFamily: 'serif', opacity: 0.7 }}
        >
          {sublabel}
        </span>
        <span
          className="text-lg italic"
          style={{ color: '#FAF7F2', fontFamily: 'Georgia, serif' }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{emoji}</span>
        <ChevronRight size={16} color={accentColor} opacity={0.7} />
      </div>

      {/* Bottom edge decoration */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`, opacity: 0.3 }}
      />
    </motion.button>
  );
}

export function ScrapbookMain({ guestName, onNavigate }: ScrapbookMainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const floralY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const floralRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-auto overflow-x-hidden"
      style={{ background: '#FAF7F2' }}
    >
      {/* Paper grain background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          zIndex: 0,
        }}
      />

      {/* ══════════════════════════════════════
          HERO — Scalloped Burgundy Card
      ══════════════════════════════════════ */}
      <section className="relative flex flex-col items-center pt-10 pb-16 px-6 overflow-hidden">
        {/* Floating botanical cutouts */}
        <motion.div
          className="absolute -left-4 top-10 pointer-events-none"
          style={{ y: floralY, rotate: floralRotate }}
        >
          <CallaLily size={80} color="rgba(94,25,36,0.15)" stemColor="#6B7028" />
        </motion.div>
        <motion.div
          className="absolute -right-2 top-20 pointer-events-none"
          style={{ y: floralY }}
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <HangingAmaranthus height={100} color="rgba(107,112,40,0.4)" />
        </motion.div>

        {/* The main scalloped card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative w-full max-w-xs"
          style={{ minHeight: 380 }}
        >
          {/* Card background */}
          <div
            className="relative w-full"
            style={{
              background: 'linear-gradient(145deg, #6a1c27 0%, #5E1924 60%, #4a1218 100%)',
              padding: '40px 32px',
              minHeight: 380,
              boxShadow: '0 20px 60px rgba(94,25,36,0.4), 0 4px 16px rgba(0,0,0,0.2)',
            }}
          >
            {/* Scalloped gold border */}
            <ScallopedCardOutline color="#D4AF37" />

            {/* Inner content */}
            <div className="relative z-10 flex flex-col items-center gap-5">
              {/* Top flourish */}
              <div className="flex items-center gap-3 w-full">
                <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.3)' }} />
                <span style={{ color: '#D4AF37', fontSize: 12 }}>✦</span>
                <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.3)' }} />
              </div>

              <p
                className="text-[9px] tracking-[0.4em] uppercase text-center"
                style={{ color: '#D4AF37', fontFamily: 'serif' }}
              >
                Together with their families
              </p>

              {/* Names */}
              <div className="text-center">
                <h1
                  className="text-4xl italic leading-tight"
                  style={{ color: '#FAF7F2', fontFamily: 'Georgia, serif' }}
                >
                  {couple.groomName}
                </h1>
                <p
                  className="text-sm my-2"
                  style={{ color: '#D4AF37', fontFamily: 'serif' }}
                >
                  &amp;
                </p>
                <h1
                  className="text-4xl italic leading-tight"
                  style={{ color: '#FAF7F2', fontFamily: 'Georgia, serif' }}
                >
                  {couple.brideName}
                </h1>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 w-full">
                <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.3)' }} />
                <span style={{ color: '#D4AF37', fontSize: 10 }}>✿</span>
                <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.3)' }} />
              </div>

              <div className="text-center">
                <p
                  className="text-xs tracking-[0.25em] mb-1"
                  style={{ color: '#D4AF37', fontFamily: 'serif' }}
                >
                  {couple.weddingDateFormatted}
                </p>
                <p
                  className="text-[10px] tracking-widest uppercase"
                  style={{ color: 'rgba(243,239,234,0.6)', fontFamily: 'serif' }}
                >
                  {couple.location}
                </p>
              </div>

              {/* Wax seal at bottom */}
              <div className="mt-2">
                <WaxSeal size={72} />
              </div>
            </div>
          </div>

          {/* Tilted botanical overlays */}
          <motion.div
            className="absolute -right-6 -top-6 pointer-events-none"
            animate={{ rotate: [3, 8, 3] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Dahlia size={64} color="#6B7028" />
          </motion.div>
          <motion.div
            className="absolute -left-4 -bottom-4 pointer-events-none"
            animate={{ rotate: [-5, 0, -5] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FloralSprig size={56} color="#5E1924" />
          </motion.div>
        </motion.div>

        {/* Personalized guest greeting */}
        {guestName !== 'Honored Guest' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center text-sm italic"
            style={{ color: 'rgba(44,42,41,0.5)', fontFamily: 'Georgia, serif' }}
          >
            Dearest {guestName}, you are warmly invited ✉
          </motion.p>
        )}
      </section>

      {/* ══════════════════════════════════════
          NAVIGATION CUTOUTS
      ══════════════════════════════════════ */}
      <section className="px-6 pb-8 flex flex-col gap-4 relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[9px] tracking-[0.4em] uppercase mb-2"
          style={{ color: '#6B7028', fontFamily: 'serif' }}
        >
          Explore Our Stationery
        </motion.p>

        {[
          {
            label: 'Countdown',
            sublabel: 'Days Until',
            color: '#6B7028',
            accentColor: '#D4AF37',
            emoji: '⏳',
            section: 'countdown' as SectionView,
          },
          {
            label: 'The Details',
            sublabel: 'Ceremony & Reception',
            color: '#5E1924',
            accentColor: '#F3EFEA',
            emoji: '🗺️',
            section: 'details' as SectionView,
          },
          {
            label: 'Our Story',
            sublabel: 'A Love Through the Years',
            color: '#2C2A29',
            accentColor: '#D4AF37',
            emoji: '📸',
            section: 'story' as SectionView,
          },
          {
            label: 'RSVP',
            sublabel: 'Kindly Reply',
            color: '#3a2a1a',
            accentColor: '#D4AF37',
            emoji: '💌',
            section: 'rsvp' as SectionView,
          },
        ].map(({ label, sublabel, color, accentColor, emoji, section }, i) => (
          <motion.div
            key={section}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            viewport={{ once: true, margin: '-20px' }}
          >
            <CutoutNav
              label={label}
              sublabel={sublabel}
              color={color}
              accentColor={accentColor}
              emoji={emoji}
              onClick={() => onNavigate(section)}
            />
          </motion.div>
        ))}
      </section>

      {/* ══════════════════════════════════════
          DETAILS PREVIEW (inline)
      ══════════════════════════════════════ */}
      <section className="px-6 py-10 relative z-10">
        <PearlChain width={280} className="mx-auto mb-8" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-5"
        >
          <p
            className="text-center text-[9px] tracking-[0.4em] uppercase"
            style={{ color: '#6B7028', fontFamily: 'serif' }}
          >
            Save the Date
          </p>

          {/* Venue card */}
          <div
            className="p-5 relative"
            style={{
              background: '#F3EFEA',
              border: '1px solid rgba(212,175,55,0.3)',
              boxShadow: '2px 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex items-start gap-3">
              <MapPin size={16} color="#5E1924" className="mt-1 shrink-0" />
              <div>
                <p
                  className="text-xs font-semibold mb-1"
                  style={{ color: '#5E1924', fontFamily: 'Georgia, serif' }}
                >
                  {couple.venue}
                </p>
                <p
                  className="text-[11px] opacity-70 leading-relaxed"
                  style={{ color: '#2C2A29', fontFamily: 'serif' }}
                >
                  {couple.venueAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="flex flex-col gap-3">
            {schedule.slice(0, 4).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="flex items-center gap-4"
              >
                <div className="flex items-center gap-2 w-16 shrink-0">
                  <Clock size={10} color="#6B7028" />
                  <span
                    className="text-[10px] tabular-nums"
                    style={{ color: '#6B7028', fontFamily: 'serif' }}
                  >
                    {item.time}
                  </span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#D4AF37' }} />
                <span className="text-xs" style={{ color: '#2C2A29', fontFamily: 'Georgia, serif' }}>
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          STORY POLAROID PREVIEW
      ══════════════════════════════════════ */}
      <section className="px-6 py-10 relative z-10 overflow-hidden">
        <PearlChain width={280} className="mx-auto mb-8" />

        <p
          className="text-center text-[9px] tracking-[0.4em] uppercase mb-8"
          style={{ color: '#6B7028', fontFamily: 'serif' }}
        >
          A Few Favourite Moments
        </p>

        <div className="grid grid-cols-2 gap-6">
          {storyMilestones.slice(0, 2).map((milestone, i) => (
            <PolaroidCard
              key={milestone.id}
              image={milestone.image}
              caption={milestone.caption}
              year={milestone.year}
              tilt={milestone.tilt}
              delay={i * 0.15}
            />
          ))}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => onNavigate('story')}
            className="text-[10px] tracking-widest uppercase hover:opacity-70 transition-opacity"
            style={{ color: '#5E1924', fontFamily: 'serif' }}
          >
            See Our Full Story →
          </button>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER MONOGRAM
      ══════════════════════════════════════ */}
      <footer className="relative z-10 py-12 flex flex-col items-center gap-6 px-6">
        <PearlChain width={280} />

        <WaxSeal size={80} />

        <div className="text-center">
          <p
            className="text-2xl italic"
            style={{ color: '#5E1924', fontFamily: 'Georgia, serif' }}
          >
            {couple.groomName} &amp; {couple.brideName}
          </p>
          <p
            className="text-[10px] tracking-[0.3em] uppercase mt-2"
            style={{ color: '#6B7028', fontFamily: 'serif' }}
          >
            {couple.weddingDateFormatted} · {couple.location}
          </p>
        </div>

        <p
          className="text-xs italic text-center max-w-xs opacity-50"
          style={{ color: '#2C2A29', fontFamily: 'Georgia, serif' }}
        >
          &ldquo;And they lived happily every after.&rdquo;
        </p>

        <div className="flex items-center gap-4 opacity-30">
          <div className="h-px w-16" style={{ background: '#D4AF37' }} />
          <span style={{ color: '#D4AF37', fontSize: 10 }}>✦</span>
          <div className="h-px w-16" style={{ background: '#D4AF37' }} />
        </div>
      </footer>
    </div>
  );
}

// ══════════════════════════════════════
// Details full view
// ══════════════════════════════════════
interface DetailsViewProps {
  onBack: () => void;
}

export function DetailsView({ onBack }: DetailsViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
      style={{ background: '#FAF7F2' }}
    >
      <div className="p-6">
        <button
          onClick={onBack}
          className="text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity mb-8"
          style={{ color: '#2C2A29', fontFamily: 'serif' }}
        >
          ← Go Back
        </button>

        <div className="max-w-sm mx-auto flex flex-col gap-8">
          <div className="text-center">
            <p className="text-[9px] tracking-[0.4em] uppercase mb-2" style={{ color: '#6B7028', fontFamily: 'serif' }}>The Wedding</p>
            <h2 className="text-3xl italic" style={{ color: '#5E1924', fontFamily: 'Georgia, serif' }}>Details</h2>
          </div>

          <PearlChain width={280} className="mx-auto" />

          {/* Venue */}
          <div className="p-6 relative" style={{ background: '#F3EFEA', border: '1px solid rgba(212,175,55,0.3)' }}>
            <ScallopedCardOutline color="#D4AF37" />
            <div className="relative z-10 flex flex-col gap-3">
              <p className="text-[9px] tracking-widest uppercase" style={{ color: '#6B7028', fontFamily: 'serif' }}>Venue</p>
              <p className="text-lg italic" style={{ color: '#5E1924', fontFamily: 'Georgia, serif' }}>{couple.venue}</p>
              <p className="text-xs opacity-70 leading-relaxed" style={{ color: '#2C2A29', fontFamily: 'serif' }}>{couple.venueAddress}</p>
              <a
                href={couple.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] tracking-wider uppercase py-2 px-4 mt-2 self-start"
                style={{ background: '#6B7028', color: '#FAF7F2', fontFamily: 'serif' }}
              >
                <MapPin size={10} />
                Open in Maps
              </a>
            </div>
          </div>

          {/* Schedule */}
          <div>
            <p className="text-[9px] tracking-widest uppercase mb-4" style={{ color: '#6B7028', fontFamily: 'serif' }}>Schedule</p>
            <div className="flex flex-col">
              {schedule.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 py-3"
                  style={{ borderBottom: i < schedule.length - 1 ? '1px solid rgba(212,175,55,0.2)' : 'none' }}
                >
                  <span className="text-[10px] tabular-nums w-12 shrink-0" style={{ color: '#6B7028', fontFamily: 'serif' }}>{item.time}</span>
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#D4AF37' }} />
                  <span className="text-xs" style={{ color: '#2C2A29', fontFamily: 'Georgia, serif' }}>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dress Code */}
          <div>
            <p className="text-[9px] tracking-widest uppercase mb-2" style={{ color: '#6B7028', fontFamily: 'serif' }}>Dress Code</p>
            <p className="text-sm italic mb-4" style={{ color: '#5E1924', fontFamily: 'Georgia, serif' }}>{dressCode.label}</p>
            <div className="flex gap-3">
              {dressCode.palette.map((swatch) => (
                <div key={swatch.name} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-10 h-10 rounded-full"
                    style={{
                      background: swatch.hex,
                      border: '1px solid rgba(0,0,0,0.1)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                    }}
                  />
                  <span className="text-[8px] text-center leading-tight" style={{ color: '#2C2A29', fontFamily: 'serif', maxWidth: 40 }}>
                    {swatch.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════
// Story full view
// ══════════════════════════════════════
interface StoryViewProps {
  onBack: () => void;
}

export function StoryView({ onBack }: StoryViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
      style={{ background: '#FAF7F2' }}
    >
      <div className="p-6">
        <button
          onClick={onBack}
          className="text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity mb-8"
          style={{ color: '#2C2A29', fontFamily: 'serif' }}
        >
          ← Go Back
        </button>

        <div className="max-w-sm mx-auto flex flex-col gap-8">
          <div className="text-center">
            <p className="text-[9px] tracking-[0.4em] uppercase mb-2" style={{ color: '#6B7028', fontFamily: 'serif' }}>A Love Story</p>
            <h2 className="text-3xl italic" style={{ color: '#5E1924', fontFamily: 'Georgia, serif' }}>Our Story</h2>
          </div>

          <PearlChain width={280} className="mx-auto" />

          {/* Polaroid grid */}
          <div className="grid grid-cols-2 gap-6">
            {storyMilestones.map((milestone, i) => (
              <PolaroidCard
                key={milestone.id}
                image={milestone.image}
                caption={milestone.caption}
                year={milestone.year}
                tilt={milestone.tilt}
                delay={i * 0.15}
              />
            ))}
          </div>

          {/* Story text */}
          <div className="text-center py-6">
            <PearlChain width={280} className="mx-auto mb-6" />
            <p
              className="text-sm italic leading-relaxed"
              style={{ color: '#2C2A29', fontFamily: 'Georgia, serif', opacity: 0.75 }}
            >
              Every story has a beginning. Ours started with a smile across a vineyard, grew through daily rituals, blossomed with a question under the stars, and now leads us here — to forever.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
