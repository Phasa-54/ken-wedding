'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Clock, ChevronRight, Calendar } from 'lucide-react';
import { ScallopedCardOutline } from './svg/ScallopedCard';
import { PearlChain } from './svg/PearlChain';
import { WaxSeal } from './svg/WaxSeal';
import { CountdownOverlay } from './CountdownOverlay';
import { RsvpSection } from './RsvpSection';
import {
  couple,
  schedule,
  dressCode,
  storyVideo,
  storyMilestones,
} from '@/data/weddingData';

type SectionView = 'main' | 'countdown' | 'details' | 'story' | 'rsvp';

interface ScrapbookMainProps {
  guestName: string;
  onNavigate: (section: SectionView) => void;
}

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
        background: '#FAF8F5',
        padding: '10px 10px 32px',
        border: '1px solid rgba(182, 164, 140, 0.15)',
        boxShadow: '2px 4px 20px rgba(182, 164, 140, 0.18), 0 1px 3px rgba(182, 164, 140, 0.1)',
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
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
      <div className="mt-2 text-center">
        <p
          className="text-[8px] tracking-widest uppercase mb-1"
          style={{ color: '#C9A49A', fontFamily: 'serif' }}
        >
          {year}
        </p>
        <p
          className="text-[11px] italic leading-tight"
          style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
        >
          {caption}
        </p>
      </div>
    </motion.div>
  );
}

function CutoutNav({
  label,
  sublabel,
  color,
  textColor,
  accentColor,
  tapeColor,
  onClick,
  emoji,
}: {
  label: string;
  sublabel: string;
  color: string;
  textColor: string;
  accentColor: string;
  tapeColor: string;
  onClick: () => void;
  emoji: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, rotate: 0.5 }}
      whileTap={{ scale: 0.97 }}
      className="w-full relative flex items-center justify-between p-5 overflow-hidden cursor-pointer"
      style={{
        background: color,
        boxShadow: '2px 4px 16px rgba(182, 164, 140, 0.16)',
      }}
    >
      {/* Tape decoration */}
      <div
        className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-4 opacity-75"
        style={{ background: tapeColor, transform: 'translateX(-50%) rotate(-1deg)' }}
      />

      <div className="flex flex-col items-start gap-1">
        <span
          className="text-[9px] tracking-[0.3em] uppercase"
          style={{ color: accentColor, fontFamily: 'serif', opacity: 0.85 }}
        >
          {sublabel}
        </span>
        <span
          className="text-lg italic"
          style={{ color: textColor, fontFamily: 'Georgia, serif' }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{emoji}</span>
        <ChevronRight size={16} color={accentColor} opacity={0.8} />
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`, opacity: 0.35 }}
      />
    </motion.button>
  );
}

export function ScrapbookMain({ guestName, onNavigate }: ScrapbookMainProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-auto overflow-x-hidden"
      style={{ background: '#FAF8F5' }}
    >
      {/* Paper grain background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          zIndex: 0,
        }}
      />

      {/* ══════════════════════════════════════
          HERO — Scalloped Dusty Pink Card
      ══════════════════════════════════════ */}
      <section className="relative flex flex-col items-center pt-10 pb-16 px-6 overflow-hidden">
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
              background: 'linear-gradient(145deg, #CF8B91 0%, #C9A49A 60%, #B87076 100%)',
              padding: '40px 32px',
              minHeight: 380,
              boxShadow: '0 20px 55px rgba(182, 164, 140, 0.28), 0 4px 16px rgba(201, 164, 154, 0.25)',
            }}
          >
            {/* Scalloped soft-white border */}
            <ScallopedCardOutline color="#FAF8F5" />

            {/* Inner content */}
            <div className="relative z-10 flex flex-col items-center gap-5">
              {/* Top flourish */}
              <div className="flex items-center gap-3 w-full">
                <div className="h-px flex-1" style={{ background: 'rgba(250, 248, 245, 0.45)' }} />
                <span style={{ color: '#CCDECB', fontSize: 12 }}>✦</span>
                <div className="h-px flex-1" style={{ background: 'rgba(250, 248, 245, 0.45)' }} />
              </div>

              <p
                className="text-[9px] tracking-[0.4em] uppercase text-center"
                style={{ color: '#FAF8F5', fontFamily: 'serif' }}
              >
                Together with their families
              </p>

              {/* Names */}
              <div className="text-center">
                <h1
                  className="text-4xl italic leading-tight"
                  style={{ color: '#FAF8F5', fontFamily: 'Georgia, serif' }}
                >
                  {couple.groomName}
                </h1>
                <p
                  className="text-sm my-2"
                  style={{ color: '#CCDECB', fontFamily: 'serif' }}
                >
                  &amp;
                </p>
                <h1
                  className="text-4xl italic leading-tight"
                  style={{ color: '#FAF8F5', fontFamily: 'Georgia, serif' }}
                >
                  {couple.brideName}
                </h1>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 w-full">
                <div className="h-px flex-1" style={{ background: 'rgba(250, 248, 245, 0.45)' }} />
                <span style={{ color: '#CCDECB', fontSize: 10 }}>✿</span>
                <div className="h-px flex-1" style={{ background: 'rgba(250, 248, 245, 0.45)' }} />
              </div>

              <div className="text-center">
                <p
                  className="text-xs tracking-[0.25em] mb-1"
                  style={{ color: '#FAF8F5', fontFamily: 'serif' }}
                >
                  {couple.weddingDateFormatted}
                </p>
                <p
                  className="text-[10px] tracking-widest uppercase"
                  style={{ color: 'rgba(250, 248, 245, 0.85)', fontFamily: 'serif' }}
                >
                  {couple.location}
                </p>
              </div>

              {/* Wax seal at bottom */}
              <div className="mt-2">
                <WaxSeal monogram={couple.monogram} size={72} color="#b6a48c" accentColor="#FAF8F5" />
              </div>
            </div>
          </div>

          {/* Tilted watercolor floral overlays */}
          <motion.div
            className="absolute -right-10 -top-8 w-36 pointer-events-none select-none z-20"
            animate={{ rotate: [2, 6, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src="/images/ornaments/watercolor%20wedding.png"
              alt=""
              aria-hidden="true"
              width={180}
              height={120}
              className="w-full h-auto"
              style={{ filter: 'drop-shadow(0 6px 12px rgba(85, 75, 57, 0.16))' }}
            />
          </motion.div>
          <motion.div
            className="absolute -left-10 -bottom-7 w-36 pointer-events-none select-none z-20"
            animate={{ rotate: [-4, 1, -4] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src="/images/ornaments/watercolor%20floral.png"
              alt=""
              aria-hidden="true"
              width={180}
              height={120}
              className="w-full h-auto"
              style={{ filter: 'drop-shadow(0 6px 12px rgba(85, 75, 57, 0.16))' }}
            />
          </motion.div>
        </motion.div>

        {/* Personalized guest greeting */}
        {guestName !== 'Honored Guest' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center text-sm italic"
            style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
          >
            Dearest {guestName}, you are warmly invited ✉
          </motion.p>
        )}
      </section>

      {/* ══════════════════════════════════════
          COUNTDOWN SECTION (inline, no click needed)
      ══════════════════════════════════════ */}
      <section className="relative z-10">
        <CountdownOverlay inline />
      </section>

      {/* ══════════════════════════════════════
          NAVIGATION CUTOUTS
      ══════════════════════════════════════ */}
      <section className="px-6 pt-10 pb-8 flex flex-col gap-4 relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[9px] tracking-[0.4em] uppercase mb-2"
          style={{ color: '#b6a48c', fontFamily: 'serif' }}
        >
          Explore Our Stationery
        </motion.p>

        {[
          {
            label: 'The Details',
            sublabel: 'Ceremony & Reception',
            color: '#C9A49A',
            textColor: '#FAF8F5',
            accentColor: '#FAF8F5',
            tapeColor: '#CCDECB',
            emoji: '🗺️',
            section: 'details' as SectionView,
          },
          {
            label: 'Our Story',
            sublabel: 'A Love Through the Years',
            color: '#b6a48c',
            textColor: '#FAF8F5',
            accentColor: '#CCDECB',
            tapeColor: '#C9A49A',
            emoji: '📸',
            section: 'story' as SectionView,
          },
        ].map(({ label, sublabel, color, textColor, accentColor, tapeColor, emoji, section }, i) => (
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
              textColor={textColor}
              accentColor={accentColor}
              tapeColor={tapeColor}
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
        <PearlChain width={280} className="mx-auto mb-5" />

        {/* Horizontal watercolor floral crown */}
        <div className="flex justify-center mb-3 pointer-events-none select-none">
          <Image
            src="/images/ornaments/watercolor%20rose.png"
            alt=""
            aria-hidden="true"
            width={220}
            height={146}
            className="w-48 h-auto opacity-95"
            style={{ filter: 'drop-shadow(0 4px 10px rgba(182, 164, 140, 0.15))' }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-5"
        >
          <p
            className="text-center text-[9px] tracking-[0.4em] uppercase"
            style={{ color: '#b6a48c', fontFamily: 'serif' }}
          >
            Save the Date
          </p>

          {/* Islamic Greeting & Intro */}
          <div className="text-center space-y-2.5 px-1">
            <p
              className="text-xs italic font-semibold"
              style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
            >
              Assalamu&apos;alaikum Warahmatullahi Wabarakatuh.
            </p>
            <p
              className="text-[11px] leading-relaxed"
              style={{ color: '#6E624B', fontFamily: 'serif' }}
            >
              Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
              Bapak/Ibu/Saudara/i untuk menghadiri pernikahan putra-putri kami,
            </p>
          </div>

          {/* Couple & Parents Two-Column */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 py-2">
            <div className="text-center flex flex-col justify-start">
              <p
                className="text-[12px] font-semibold leading-snug mb-1.5"
                style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
              >
                Firdaus Cahyatun Nufus, S.Fil
              </p>
              <p
                className="text-[10px] leading-relaxed"
                style={{ color: '#6E624B', fontFamily: 'serif' }}
              >
                Putra dari
                <br />
                Bpk. Supamit Purwowidodo (Alm)
                <br />
                dan Ibu Salinah
              </p>
            </div>

            <div
              className="w-px my-1"
              style={{ background: 'rgba(182, 164, 140, 0.45)' }}
            />

            <div className="text-center flex flex-col justify-start">
              <p
                className="text-[12px] font-semibold leading-snug mb-1.5"
                style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
              >
                Ken Zahidah
              </p>
              <p
                className="text-[10px] leading-relaxed"
                style={{ color: '#6E624B', fontFamily: 'serif' }}
              >
                Putri dari
                <br />
                Bpk. Mohammad Isa (Alm.)
                <br />
                dan Ibu Tarwiasih
                <br />
                / Gowie Andegre
              </p>
            </div>
          </div>

          <p
            className="text-center text-[11px]"
            style={{ color: '#6E624B', fontFamily: 'serif' }}
          >
            yang Insya Allah akan diselenggarakan pada :
          </p>

          {/* Event Cards with Center Icons */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5">
            {/* Akad & Resepsi Card */}
            <div
              className="p-1.5 rounded-xl"
              style={{
                border: '1.5px solid #b6a48c',
                background: '#FAF8F5',
                boxShadow: '2px 3px 12px rgba(182, 164, 140, 0.16)',
              }}
            >
              <div
                className="rounded-lg px-2.5 py-3.5 text-center flex flex-col items-center justify-center min-h-[158px]"
                style={{ background: '#C9A49A' }}
              >
                <span
                  className="px-2.5 py-0.5 rounded-full text-[8px] font-semibold tracking-[0.12em] uppercase mb-2.5"
                  style={{
                    background: '#FAF8F5',
                    color: '#554B39',
                    fontFamily: 'serif',
                  }}
                >
                  Akad &amp; Resepsi
                </span>
                <p
                  className="text-[11px] tracking-[0.14em] uppercase"
                  style={{ color: '#FAF8F5', fontFamily: 'Georgia, serif' }}
                >
                  Senin
                </p>
                <p
                  className="text-2xl font-semibold leading-tight my-0.5"
                  style={{ color: '#FAF8F5', fontFamily: 'Georgia, serif' }}
                >
                  21
                </p>
                <p
                  className="text-[10px] mb-2"
                  style={{ color: '#FAF8F5', fontFamily: 'serif' }}
                >
                  Desember 2026
                </p>
                <p
                  className="text-[9px] leading-snug"
                  style={{ color: 'rgba(250, 248, 245, 0.92)', fontFamily: 'serif' }}
                >
                  Pukul : 08.00 WIB
                  <br />
                  s/d 10.00 WIB
                </p>
              </div>
            </div>

            {/* Center Calendar & Clock Icons */}
            <div className="flex flex-col items-center justify-center gap-4 px-0.5">
              <div
                className="p-2 rounded-lg"
                style={{
                  background: '#CCDECB',
                  border: '1px solid rgba(182, 164, 140, 0.35)',
                }}
              >
                <Calendar size={20} color="#554B39" strokeWidth={1.6} />
              </div>
              <div
                className="p-2 rounded-full"
                style={{
                  background: '#FAF8F5',
                  border: '1px solid rgba(182, 164, 140, 0.45)',
                }}
              >
                <Clock size={20} color="#C9A49A" strokeWidth={1.6} />
              </div>
            </div>

            {/* Walimatul Ursy Card */}
            <div
              className="p-1.5 rounded-xl"
              style={{
                border: '1.5px solid #b6a48c',
                background: '#FAF8F5',
                boxShadow: '2px 3px 12px rgba(182, 164, 140, 0.16)',
              }}
            >
              <div
                className="rounded-lg px-2.5 py-3.5 text-center flex flex-col items-center justify-center min-h-[158px]"
                style={{ background: '#CCDECB' }}
              >
                <span
                  className="px-2.5 py-0.5 rounded-full text-[8px] font-semibold tracking-[0.12em] uppercase mb-2.5"
                  style={{
                    background: '#FAF8F5',
                    color: '#554B39',
                    fontFamily: 'serif',
                  }}
                >
                  Walimatul Ursy
                </span>
                <p
                  className="text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
                >
                  Sabtu-Ahad
                </p>
                <p
                  className="text-2xl font-semibold leading-tight my-0.5"
                  style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
                >
                  19-20
                </p>
                <p
                  className="text-[10px]"
                  style={{ color: '#554B39', fontFamily: 'serif' }}
                >
                  Desember 2026
                </p>
              </div>
            </div>
          </div>

          {/* Venue Address Footer */}
          <div className="text-center pt-1">
            <p
              className="text-xs font-semibold"
              style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
            >
              Kediaman Mempelai Wanita
            </p>
            <p
              className="text-[11px] mt-0.5"
              style={{ color: '#6E624B', fontFamily: 'serif' }}
            >
              Grecol RT. 05 / RW. 04 Kalimanah Purbalingga
            </p>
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
          style={{ color: '#b6a48c', fontFamily: 'serif' }}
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
            className="text-[10px] tracking-widest uppercase hover:opacity-70 transition-opacity cursor-pointer"
            style={{ color: '#C9A49A', fontFamily: 'serif' }}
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

        <div className="relative flex items-center justify-center">
          <Image
            src="/images/ornaments/dusty%20rose.png"
            alt=""
            aria-hidden="true"
            width={160}
            height={160}
            className="absolute w-36 h-auto opacity-30 pointer-events-none select-none"
          />
          <div className="relative z-10">
            <WaxSeal monogram={couple.monogram} size={80} color="#C9A49A" accentColor="#FAF8F5" />
          </div>
        </div>

        <div className="text-center">
          <p
            className="text-2xl italic"
            style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}
          >
            {couple.groomName} &amp; {couple.brideName}
          </p>
          <p
            className="text-[10px] tracking-[0.3em] uppercase mt-2"
            style={{ color: '#b6a48c', fontFamily: 'serif' }}
          >
            {couple.weddingDateFormatted} · {couple.location}
          </p>
        </div>

        <div
          className="max-w-xs mx-auto px-5 py-6 rounded-sm text-center space-y-3"
          style={{
            background: 'rgba(255, 255, 255, 0.55)',
            border: '1px solid rgba(182, 164, 140, 0.28)',
            boxShadow: '0 4px 16px rgba(182, 164, 140, 0.1)',
          }}
        >
          <div className="space-y-1">
            <p
              className="text-xs italic leading-relaxed"
              style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
            >
              &ldquo;Hope. It is the only thing stronger than fear. Remember who the real enemy is.&rdquo;
            </p>
            <p
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{ color: '#C9A49A', fontFamily: 'serif' }}
            >
              — The Hunger Games
            </p>
          </div>

          <div className="h-px w-12 mx-auto" style={{ background: 'rgba(182, 164, 140, 0.35)' }} />

          <p
            className="text-[11px] leading-relaxed"
            style={{ color: '#6E624B', fontFamily: 'serif' }}
          >
            Semoga di tengah dunia yang tak selalu berjalan sebagaimana mestinya, kita tidak kehilangan harapan, keberanian, dan kepedulian terhadap sesama. Semoga kita tidak sibuk mempertentangkan satu sama lain hingga lupa bahwa musuh terbesar kehidupan bersama adalah ketidakadilan, keserakahan, dan hilangnya rasa kemanusiaan.
          </p>

          <p
            className="text-[11px] leading-relaxed"
            style={{ color: '#6E624B', fontFamily: 'serif' }}
          >
            Harapan tidak akan mudah dipadamkan selama masih ada orang-orang yang bersedia memperjuangkannya. Sebab perubahan selalu membutuhkan mereka yang tidak berhenti percaya bahwa kehidupan yang lebih adil masih mungkin diperjuangkan.
          </p>

          <p
            className="text-[11px] leading-relaxed"
            style={{ color: '#6E624B', fontFamily: 'serif' }}
          >
            Semoga Allah SWT memberkahi pernikahan kami, melimpahkan sakinah, mawaddah, wa rahmah, serta menjadikan keluarga kami senantiasa tumbuh dalam kasih sayang, kejujuran, kepedulian, dan kebermanfaatan bagi sesama.
          </p>

          <div className="pt-1 space-y-1">
            <p
              className="text-[11px] italic"
              style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
            >
              Terima kasih atas doa dan kehadiran Bapak/Ibu/Saudara/i.
            </p>
            <p
              className="text-[11px] italic font-semibold"
              style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
            >
              Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh.
            </p>
          </div>
        </div>
        

        <div className="flex items-center gap-4 opacity-50">
          <div className="h-px w-16" style={{ background: '#C9A49A' }} />
          <span style={{ color: '#C9A49A', fontSize: 10 }}>✦</span>
          <div className="h-px w-16" style={{ background: '#C9A49A' }} />
        </div>
      </footer>

      {/* ══════════════════════════════════════
          RSVP SECTION (inline at the very bottom)
      ══════════════════════════════════════ */}
      <section className="relative z-10 pb-8">
        <RsvpSection guestName={guestName} inline />
      </section>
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
      style={{ background: '#FAF8F5' }}
    >
      <div className="p-6">
        <button
          onClick={onBack}
          className="text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity mb-8 cursor-pointer"
          style={{ color: '#b6a48c', fontFamily: 'serif' }}
        >
          ← Go Back
        </button>

        <div className="max-w-sm mx-auto flex flex-col gap-8">
          <div className="text-center">
            <Image
              src="/images/ornaments/watercolor%20rose.png"
              alt=""
              aria-hidden="true"
              width={200}
              height={133}
              className="w-44 h-auto mx-auto mb-2 pointer-events-none select-none opacity-95"
              style={{ filter: 'drop-shadow(0 4px 10px rgba(182, 164, 140, 0.15))' }}
            />
            <p className="text-[9px] tracking-[0.4em] uppercase mb-2" style={{ color: '#b6a48c', fontFamily: 'serif' }}>The Wedding</p>
            <h2 className="text-3xl italic" style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}>Details</h2>
          </div>

          <PearlChain width={280} className="mx-auto" />

          {/* Venue */}
          <div className="p-6 relative" style={{ background: '#CCDECB', border: '1px solid rgba(182, 164, 140, 0.25)' }}>
            <ScallopedCardOutline color="#FAF8F5" />
            <div className="relative z-10 flex flex-col gap-3">
              <p className="text-[9px] tracking-widest uppercase" style={{ color: '#b6a48c', fontFamily: 'serif' }}>Venue</p>
              <p className="text-lg italic" style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}>{couple.venue}</p>
              <p className="text-xs opacity-85 leading-relaxed" style={{ color: '#b6a48c', fontFamily: 'serif' }}>{couple.venueAddress}</p>
              <a
                href={couple.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] tracking-wider uppercase py-2 px-4 mt-2 self-start"
                style={{ background: '#C9A49A', color: '#FAF8F5', fontFamily: 'serif' }}
              >
                <MapPin size={10} />
                Open in Maps
              </a>
            </div>
          </div>

          {/* Schedule */}
          <div>
            <p className="text-[9px] tracking-widest uppercase mb-4" style={{ color: '#b6a48c', fontFamily: 'serif' }}>Schedule</p>
            <div className="flex flex-col">
              {schedule.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 py-3"
                  style={{ borderBottom: i < schedule.length - 1 ? '1px solid rgba(201, 164, 154, 0.25)' : 'none' }}
                >
                  <span className="text-[10px] tabular-nums w-12 shrink-0" style={{ color: '#C9A49A', fontFamily: 'serif' }}>{item.time}</span>
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#b6a48c' }} />
                  <span className="text-xs" style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dress Code */}
          <div>
            <p className="text-[9px] tracking-widest uppercase mb-2" style={{ color: '#b6a48c', fontFamily: 'serif' }}>Dress Code</p>
            <p className="text-sm italic mb-4" style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}>{dressCode.label}</p>
            <div className="flex gap-3">
              {dressCode.palette.map((swatch) => (
                <div key={swatch.name} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-10 h-10 rounded-full"
                    style={{
                      background: swatch.hex,
                      border: '1px solid rgba(182, 164, 140, 0.2)',
                      boxShadow: '0 2px 6px rgba(182, 164, 140, 0.14)',
                    }}
                  />
                  <span className="text-[8px] text-center leading-tight" style={{ color: '#b6a48c', fontFamily: 'serif', maxWidth: 44 }}>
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

function getYouTubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export function StoryView({ onBack }: StoryViewProps) {
  const youtubeEmbedUrl = storyVideo.src ? getYouTubeEmbedUrl(storyVideo.src) : null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
      style={{ background: '#FAF8F5' }}
    >
      <div className="p-6">
        <button
          onClick={onBack}
          className="text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity mb-8 cursor-pointer"
          style={{ color: '#b6a48c', fontFamily: 'serif' }}
        >
          ← Go Back
        </button>

        <div className="max-w-sm mx-auto flex flex-col gap-8">
          <div className="text-center">
            <Image
              src="/images/ornaments/peony%201.png"
              alt=""
              aria-hidden="true"
              width={130}
              height={130}
              className="w-28 h-auto mx-auto mb-2 pointer-events-none select-none opacity-90"
              style={{ filter: 'drop-shadow(0 4px 10px rgba(182, 164, 140, 0.15))' }}
            />
            <p className="text-[9px] tracking-[0.4em] uppercase mb-2" style={{ color: '#b6a48c', fontFamily: 'serif' }}>A Love Story</p>
            <h2 className="text-3xl italic" style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}>Our Story</h2>
          </div>

          <PearlChain width={280} className="mx-auto" />

          {/* Video placeholder / player at the top before polaroid photos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-2.5 rounded-[2px]"
            style={{
              background: '#FAF8F5',
              border: '1px solid rgba(182, 164, 140, 0.22)',
              boxShadow: '2px 4px 20px rgba(182, 164, 140, 0.18)',
            }}
          >
            <div
              className="relative w-full aspect-video overflow-hidden flex flex-col items-center justify-center"
              style={{ background: '#CCDECB' }}
            >
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title={storyVideo.caption}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : storyVideo.src ? (
                <video
                  src={storyVideo.src}
                  poster={storyVideo.poster || undefined}
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: '#C9A49A',
                      boxShadow: '0 4px 12px rgba(182, 164, 140, 0.25)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="#FAF8F5">
                      <polygon points="4,2 14,8 4,14" />
                    </svg>
                  </div>
                  <p
                    className="text-xs italic mt-1"
                    style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
                  >
                    {storyVideo.caption}
                  </p>
                  <p
                    className="text-[9px] tracking-widest uppercase opacity-70"
                    style={{ color: '#b6a48c', fontFamily: 'serif' }}
                  >
                    Video Placeholder · 16:9
                  </p>
                </div>
              )}
            </div>
          </motion.div>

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
              style={{ color: '#b6a48c', fontFamily: 'Georgia, serif', opacity: 0.85 }}
            >
              Every story has a beginning. Ours started with a smile, grew through daily rituals, blossomed with a promise, and now leads us here — to forever.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
